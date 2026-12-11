import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { ANNUAL_BILLED_SLUGS } from './annual-billed'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'
import { READER_DISCOUNTS } from './reader-discount'

const SCOUT = '2026-12-10'
const SLUGS = [
  'lenz',
  'switch-ai',
  'vevos',
  'mina',
  'whalesync',
  'fencer-intel',
  'career-visibility-report-by-trove',
  'amnify',
  'context-link',
  'citable',
  'solid',
  'freebuff',
  'agnost-ai',
  'concourse',
  'magic-patterns',
  'trigger-dev',
  'makelead',
  'artie-catalog',
  'weave',
  'exaflop',
  'postatron',
  'signal-by-vouch',
  'reflex',
  'openpencil',
  'motn',
  'subq-savant',
  'index-for-mac',
  'morrow',
  'cruise',
  'alesia',
  'miga',
  'opaline',
  'numen',
  'mira',
  'pandaprobe',
  'sixwings',
  'human-required',
  'dl-new',
  'tixsight'
] as const
type Slug = (typeof SLUGS)[number]

const NONE = {
  hasProgram: false,
  network: null,
  sourceUrl: null,
  status: 'none',
  commissionNote: null,
}

function seed(slug: string) {
  const tool = toolSeeds.find((item) => item.slug === slug)
  if (!tool) throw new Error('missing ' + slug)
  return tool
}

describe('bot scout 2026-12-10', () => {
  it('adds 39 unique unrated tools and does not reuse a slug', () => {
    expect(new Set(SLUGS).size).toBe(39)
    expect(toolSeeds.filter((tool) => SLUGS.includes(tool.slug as Slug))).toHaveLength(39)
    expect(new Set(toolSeeds.map((tool) => tool.slug)).size).toBe(toolSeeds.length)
    expect(toolSeeds).toHaveLength(1903)
    expect(toolSeeds.filter((tool) => !tool.unlisted)).toHaveLength(1899)
    expect(toolSeeds.filter((tool) => tool.unlisted)).toHaveLength(4)
    expect(unratedSlugs).toHaveLength(1791)
    for (const slug of SLUGS) {
      const tool = seed(slug)
      expect(tool.addedAt, slug).toBe(SCOUT)
      expect(tool.lastVerifiedAt, slug).toBe(SCOUT)
      expect(tool.fits, slug).toEqual([])
      expect(tool.unlisted, slug).toBeFalsy()
      expect(tool.needsVerification, slug).toBeFalsy()
      expect(tool.url.startsWith('https://'), slug).toBe(true)
      expect(tool.url, slug).not.toMatch(/\/go(\/|$)/)
      expect(tool.url.includes('?'), slug).toBe(false)
      expect(tool.allowedHosts, slug).toEqual([new URL(tool.url).hostname])
      expect(tool.affiliate.affiliateUrl, slug).toBeUndefined()
      expect(unratedSlugs, slug).toContain(slug)
      const copy = tool.shortDesc + ' ' + tool.longDesc
      expect(copy, slug).not.toMatch(/the scout found|catalog URL|sourced from|query string|hand-off|handoff/i)
    }
    expect(seed('lenz').name).toBe('Lenz')
    expect(seed('tixsight').name).toBe('TixSight')
    expect(seed('opaline').url).toBe('https://github.com/evrendom/opaline')
  })

  it('keeps scout categories that already exist', () => {
    const existing = new Set(toolSeeds.filter((tool) => !SLUGS.includes(tool.slug as Slug)).map((tool) => tool.category))
    const categories: Record<Slug, string> = {
  'lenz': 'Research',
  'switch-ai': 'Agent builder',
  'vevos': 'Automation',
  'mina': 'Meetings',
  'whalesync': 'Automation',
  'fencer-intel': 'Development',
  'career-visibility-report-by-trove': 'Research',
  'amnify': 'Development',
  'context-link': 'Productivity',
  'citable': 'SEO',
  'solid': 'Agent builder',
  'freebuff': 'Coding assistant',
  'agnost-ai': 'Development',
  'concourse': 'Automation',
  'magic-patterns': 'Design',
  'trigger-dev': 'Development',
  'makelead': 'Automation',
  'artie-catalog': 'Development',
  'weave': 'Coding assistant',
  'exaflop': 'Coding assistant',
  'postatron': 'Automation',
  'signal-by-vouch': 'Writing',
  'reflex': 'App builder',
  'openpencil': 'Design',
  'motn': 'AI video',
  'subq-savant': 'Development',
  'index-for-mac': 'Productivity',
  'morrow': 'Agent builder',
  'cruise': 'Coding assistant',
  'alesia': 'Development',
  'miga': 'Productivity',
  'opaline': 'Development',
  'numen': 'Productivity',
  'mira': 'Agent builder',
  'pandaprobe': 'Development',
  'sixwings': 'SEO',
  'human-required': 'Productivity',
  'dl-new': 'Coding assistant',
  'tixsight': 'Research'
    }
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<Slug, { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
  'lenz': { pricingModel: 'freemium', priceFromUsd: 19, hasFreeTier: true, label: 'Free tier, then $19 and up' },
  'switch-ai': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'vevos': { pricingModel: 'freemium', priceFromUsd: 9, hasFreeTier: true, label: 'Free tier, then $9 and up' },
  'mina': { pricingModel: 'paid', priceFromUsd: 20, hasFreeTier: false, label: '$20 and up' },
  'whalesync': { pricingModel: 'freemium', priceFromUsd: 20, hasFreeTier: true, label: 'Free tier, then $20 and up' },
  'fencer-intel': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'career-visibility-report-by-trove': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'amnify': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'context-link': { pricingModel: 'paid', priceFromUsd: 19, hasFreeTier: false, label: '$19 and up' },
  'citable': { pricingModel: 'freemium', priceFromUsd: 99, hasFreeTier: true, label: 'Free tier, then $99 and up' },
  'solid': { pricingModel: 'paid', priceFromUsd: 20, hasFreeTier: false, label: '$20 and up' },
  'freebuff': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'agnost-ai': { pricingModel: 'freemium', priceFromUsd: 499, hasFreeTier: true, label: 'Free tier, then $499 and up' },
  'concourse': { pricingModel: 'paid', priceFromUsd: 17, hasFreeTier: false, label: '$17 and up' },
  'magic-patterns': { pricingModel: 'freemium', priceFromUsd: 20, hasFreeTier: true, label: 'Free tier, then $20 and up' },
  'trigger-dev': { pricingModel: 'freemium', priceFromUsd: 10, hasFreeTier: true, label: 'Free tier, then $10 and up' },
  'makelead': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'artie-catalog': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'weave': { pricingModel: 'paid', priceFromUsd: 10, hasFreeTier: false, label: '$10 and up' },
  'exaflop': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'postatron': { pricingModel: 'paid', priceFromUsd: 15, hasFreeTier: false, label: '$15 and up' },
  'signal-by-vouch': { pricingModel: 'paid', priceFromUsd: 49, hasFreeTier: false, label: '$49 and up' },
  'reflex': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'openpencil': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'motn': { pricingModel: 'paid', priceFromUsd: 20, hasFreeTier: false, label: '$20 and up' },
  'subq-savant': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'index-for-mac': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'morrow': { pricingModel: 'freemium', priceFromUsd: 199, hasFreeTier: true, label: 'Free tier, then $199 and up' },
  'cruise': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'alesia': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'miga': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'opaline': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'numen': { pricingModel: 'paid', priceFromUsd: 4.99, hasFreeTier: false, label: '$4.99 and up' },
  'mira': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'pandaprobe': { pricingModel: 'freemium', priceFromUsd: 299, hasFreeTier: true, label: 'Free tier, then $299 and up' },
  'sixwings': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'human-required': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'dl-new': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'tixsight': { pricingModel: 'paid', priceFromUsd: 99, hasFreeTier: false, label: '$99 and up' }
    }
    const platforms: Record<Slug, string[]> = {
  'lenz': ['Web', 'API'],
  'switch-ai': ['Web', 'Self-hosted'],
  'vevos': ['Web'],
  'mina': ['Web', 'macOS', 'Windows'],
  'whalesync': ['Web'],
  'fencer-intel': ['Web'],
  'career-visibility-report-by-trove': ['Web'],
  'amnify': ['Web'],
  'context-link': ['Web'],
  'citable': ['Web'],
  'solid': ['Web'],
  'freebuff': ['Web', 'iOS', 'Android', 'Terminal'],
  'agnost-ai': ['Web', 'API'],
  'concourse': ['Web'],
  'magic-patterns': ['Web'],
  'trigger-dev': ['Web', 'Self-hosted'],
  'makelead': ['Web'],
  'artie-catalog': ['Web'],
  'weave': ['Terminal'],
  'exaflop': ['Web'],
  'postatron': ['Web', 'API'],
  'signal-by-vouch': ['Web'],
  'reflex': ['Web', 'Self-hosted'],
  'openpencil': ['Web', 'macOS', 'Windows', 'Linux'],
  'motn': ['Web'],
  'subq-savant': ['API'],
  'index-for-mac': ['macOS'],
  'morrow': ['Web', 'Self-hosted'],
  'cruise': ['Self-hosted'],
  'alesia': ['macOS'],
  'miga': ['iOS'],
  'opaline': ['macOS', 'Linux'],
  'numen': ['macOS'],
  'mira': ['macOS'],
  'pandaprobe': ['Web', 'Self-hosted'],
  'sixwings': ['Web'],
  'human-required': ['macOS', 'iOS'],
  'dl-new': ['Terminal'],
  'tixsight': ['Web']
    }
    for (const slug of SLUGS) {
      const tool = seed(slug)
      const expected = priced[slug]
      expect(tool, slug).toMatchObject({
        pricingModel: expected.pricingModel,
        priceFromUsd: expected.priceFromUsd,
        hasFreeTier: expected.hasFreeTier,
      })
      expect(priceLabel(tool), slug).toBe(expected.label)
      expect(tool.platforms, slug).toEqual(platforms[slug])
      expect(ANNUAL_BILLED_SLUGS as readonly string[], slug).not.toContain(slug)
    }
    for (const slug of ['switch-ai', 'amnify', 'makelead', 'exaflop', 'reflex', 'openpencil', 'subq-savant', 'index-for-mac', 'alesia', 'miga', 'mira', 'sixwings', 'human-required', 'dl-new'] as const) {
      expect(seed(slug).longDesc + seed(slug).shortDesc, slug).not.toMatch(/\$\d/)
      expect(seed(slug).priceFromUsd, slug).toBeNull()
    }
  })

  it('adds no reader discount code and stores no public vendor offer as a deal', () => {
    for (const slug of SLUGS) {
      expect(READER_DISCOUNTS.map((discount) => discount.slug) as string[], slug).not.toContain(slug)
      const tool = seed(slug)
      const copy = tool.shortDesc + ' ' + tool.longDesc
      expect(copy, slug).not.toMatch(/exclusive|reader deal|member code|BestBotFor code/i)
      expect(copy, slug).not.toMatch(/PRODUCTHUNT|AIAGENT50|CONCOURSEPH|HUNT40|EARLYBIRD/)
    }
  })

  it('leaves the new tools on the empty affiliate', () => {
    for (const slug of SLUGS) {
      expect(APPROVED_ACTIVE_AFFILIATES as readonly string[], slug).not.toContain(slug)
      expect(PREPARED_AFFILIATE_SLUGS as readonly string[], slug).not.toContain(slug)
      expect(seed(slug).affiliate, slug).toEqual(NONE)
      expect(servesAffiliateLink(slug, null, seed(slug).affiliate.status), slug).toBe(false)
    }
    const catalog = readFileSync(new URL('../data/catalog.ts', import.meta.url), 'utf8')
    const scoutBlock = catalog.slice(catalog.indexOf('Bot scout 2026-12-10'))
    expect(scoutBlock).not.toContain('affiliateUrl')
    expect(scoutBlock).not.toContain('camp_id')
    expect(scoutBlock).not.toContain('rel="sponsored"')
    expect(scoutBlock).not.toMatch(/status: 'active'/)
    expect(scoutBlock).not.toMatch(/\?ref=|\?via=|utm_/)
    expect(scoutBlock).not.toContain('ref.viktor.com')
    expect(scoutBlock).toContain('SCOUTED_2026_12_10')
  })

  it('sends /go for each new tool to that tool’s official URL, with no affiliate link', async () => {
    for (const slug of SLUGS) {
      const tool = seed(slug)
      const official = new URL(tool.url)
      const officialPath = official.origin + official.pathname
      const head = resolveHeadGoRedirect(slug)
      expect(head, slug).toMatchObject({ status: 302 })
      if (head.status !== 302) continue
      const headUrl = new URL(head.location)
      expect(headUrl.origin + headUrl.pathname, slug).toBe(officialPath)
      expect(headUrl.search, slug).toBe('')
      const get = await resolveGoRedirect({
        headers: new Headers(),
        ip: '203.0.113.57',
        siteUrl: 'https://bestbotfor.com',
        seedUrl: tool.url,
        seedAffiliateUrl: tool.affiliate.affiliateUrl ?? null,
        seedAffiliateStatus: tool.affiliate.status,
        allowedHosts: tool.allowedHosts,
        limit: async () => ({ ok: true }),
        loadTool: async () => ({ id: 1, url: tool.url, affiliateUrl: null, affiliateStatus: tool.affiliate.status }),
      })
      expect(get.status, slug).toBe(302)
      if (get.status !== 302) continue
      const destination = new URL(get.location)
      expect(destination.origin + destination.pathname, slug).toBe(officialPath)
      expect(destination.hostname, slug).toBe(tool.allowedHosts[0])
      expect(destination.searchParams.get('utm_source'), slug).toBe('bestbotfor')
      expect(destination.searchParams.get('utm_medium'), slug).toBe('referral')
      expect(destination.searchParams.get('utm_campaign'), slug).toBe('direct')
      expect([...destination.searchParams.keys()].sort(), slug).toEqual(['utm_campaign', 'utm_medium', 'utm_source'])
      expect(get.click?.affiliate, slug).toBe(false)
      expect(get.click?.subIdParam, slug).toBeNull()
    }
  })
})
