import { afterEach, describe, expect, it, vi } from 'vitest'

const TRACKING = 'https://www.nexscope.ai/?fpr=mark-c56b83'

const state = vi.hoisted(() => ({
  loaded: [] as string[],
}))

vi.mock('next/server', async () => {
  const actual = await vi.importActual<typeof import('next/server')>('next/server')
  return { ...actual, after: () => {} }
})
vi.mock('@/lib/db', () => ({
  getDb: () => ({
    insert: () => ({
      values: () => Promise.resolve(),
    }),
  }),
}))
vi.mock('@/lib/rate-limit', () => ({ consumeRateLimit: () => Promise.resolve({ ok: true, remaining: 1, resetAt: 0 }) }))
vi.mock('@/lib/catalog', () => ({
  getTool: (slug: string) => {
    state.loaded.push(slug)
    if (slug !== 'nexscope') return Promise.resolve(null)
    return Promise.resolve({
      id: 42,
      url: 'https://www.nexscope.ai',
      affiliate: { affiliateUrl: 'https://www.nexscope.ai/?fpr=mark-c56b83', status: 'active', network: null },
    })
  },
}))

import { GET, HEAD } from './route'

const go = (slug: string, search = '') =>
  GET(new Request(`https://bestbotfor.com/go/${slug}${search}`), { params: Promise.resolve({ slug }) })

afterEach(() => {
  state.loaded = []
})

describe('/go/nexscope', () => {
  it('redirects to the exact tracking link and loads the Nexscope catalog row', async () => {
    for (const search of ['', '?utm_source=guide&x=1', '?ref=other']) {
      state.loaded = []
      const res = await go('nexscope', search)
      expect(res.status, search).toBe(302)
      expect(res.headers.get('location'), search).toBe(TRACKING)
      expect(state.loaded, search).toEqual(['nexscope'])
    }
  })

  it('HEAD stays on the official site', async () => {
    const res = await HEAD(new Request('https://bestbotfor.com/go/nexscope', { method: 'HEAD' }), {
      params: Promise.resolve({ slug: 'nexscope' }),
    })
    expect(res.status).toBe(302)
    expect(res.headers.get('location')).toBe('https://www.nexscope.ai/')
    expect(state.loaded).toEqual([])
  })
})
