import { afterEach, describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'
import robots from '@/app/robots'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { resolveRobots } = require('next/dist/build/webpack/loaders/metadata/resolve-route-data') as { resolveRobots: (r: unknown) => string }
const ORIG = process.env.VERCEL_ENV
afterEach(() => { process.env.VERCEL_ENV = ORIG })

// RFC 9309 / Google: pick the most specific matching group (exact UA token, else *); longest matching rule wins; tie -> Allow.
function groups(txt: string) {
  const out: { agents: string[]; rules: { allow: boolean; path: string }[] }[] = []
  let cur: (typeof out)[number] | null = null, lastWasAgent = false
  for (const raw of txt.split('\n')) {
    const line = raw.replace(/#.*/, '').trim(); if (!line) continue
    const [k, ...v] = line.split(':'); const key = k!.trim().toLowerCase(); const val = v.join(':').trim()
    if (key === 'user-agent') { if (!lastWasAgent || !cur) { cur = { agents: [], rules: [] }; out.push(cur) } cur.agents.push(val.toLowerCase()); lastWasAgent = true; continue }
    lastWasAgent = false
    if (cur && (key === 'allow' || key === 'disallow')) cur.rules.push({ allow: key === 'allow', path: val })
  }
  return out
}
const toRe = (p: string) => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'))
function allowed(txt: string, ua: string, path: string) {
  const gs = groups(txt)
  const g = gs.filter((x) => x.agents.includes(ua.toLowerCase())); const rules = (g.length ? g : gs.filter((x) => x.agents.includes('*'))).flatMap((x) => x.rules)
  let best: { allow: boolean; path: string } | null = null
  for (const r of rules) { if (r.path === '' ) continue; if (!toRe(r.path).test(path)) continue
    if (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow)) best = r }
  return best ? best.allow : true
}
const render = (env: string) => { process.env.VERCEL_ENV = env; return resolveRobots(robots()) }
const UAS = ['Googlebot', 'Twitterbot', 'LinkedInBot', 'facebookexternalhit', 'GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Bingbot']

describe('QA99 robots.txt', () => {
  it('production text', () => { const t = render('production'); console.log(t); expect(t).toContain('Allow: /api/og') })
  it('/api/og (with query) open; every other /api route still closed; private paths closed; for every UA', () => {
    const t = render('production')
    const routes = execSync("find src/app/api -name 'route.ts*'").toString().trim().split('\n').map((f) => '/' + f.replace(/^src\/app\//, '').replace(/\/route\.tsx?$/, ''))
    for (const ua of UAS) {
      expect(allowed(t, ua, '/api/og'), ua).toBe(true)
      expect(allowed(t, ua, '/api/og?kind=compare&pair=a-vs-b'), ua).toBe(true)
      for (const r of routes.filter((r) => r !== '/api/og')) expect(allowed(t, ua, r), `${ua} ${r}`).toBe(false)
      for (const p of ['/api/', '/api/stripe/webhook', '/go/x', '/members', '/admin', '/admin/sponsors', '/sign-in', '/sign-up', '/api/sponsor']) expect(allowed(t, ua, p), `${ua} ${p}`).toBe(false)
      for (const p of ['/', '/pricing', '/compare/a-vs-b', '/best/chat']) expect(allowed(t, ua, p), `${ua} ${p}`).toBe(true)
    }
  })
  it('PREFIX: /api/og also opens any future /api/og* sibling (records current behaviour)', () => {
    const t = render('production')
    const r = Object.fromEntries(['/api/ogx', '/api/og-anything', '/api/og/sub', '/api/OG'].map((p) => [p, allowed(t, 'Googlebot', p)]))
    console.log('PREFIX', JSON.stringify(r))
    expect(r['/api/OG']).toBe(false)
  })
  it('private Disallow list identical to main 3cfef42', () => {
    const main = execSync('git show 3cfef42:src/app/robots.ts').toString()
    const m = main.match(/const disallow = (\[[^\]]+\])/)![1]
    expect(readFileSync('src/app/robots.ts', 'utf8')).toContain(`const disallow = ${m}`)
  })
  it('preview and development: Disallow /, no Allow', () => {
    for (const env of ['preview', 'development', '']) { const t = render(env); console.log(env, JSON.stringify(t)); expect(t).toMatch(/Disallow: \/\n/); expect(t).not.toMatch(/Allow:/); for (const ua of UAS) { expect(allowed(t, ua, '/api/og'), ua).toBe(false); expect(allowed(t, ua, '/'), ua).toBe(false) } }
  })
})
