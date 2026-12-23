import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { ANNUAL_BILLED_SLUGS } from './annual-billed'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'
import { READER_DISCOUNTS } from './reader-discount'

const SCOUT = '2026-12-22'
const SLUGS = [
  'boski',
  'elyx',
  'tembo-bots',
  'year-of-travel',
  'openwaka',
  'cape',
  'hairshapely',
  'crisp-caption',
  'focallab',
  'image-text-editor',
  'agentivity',
  'unfraimed',
  'aria-voice',
  'cadabra-ai',
  'instibrain',
  'dashpad',
  'vibepilot',
  'cotton',
  'dubsync'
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

describe('bot scout 2026-12-22', () => {
  it('adds 19 unique unrated tools and does not reuse a slug', () => {
    expect(new Set(SLUGS).size).toBe(19)
    expect(toolSeeds.filter((tool) => SLUGS.includes(tool.slug as Slug))).toHaveLength(19)
    expect(new Set(toolSeeds.map((tool) => tool.slug)).size).toBe(toolSeeds.length)
    expect(toolSeeds).toHaveLength(2154)
    expect(toolSeeds.filter((tool) => !tool.unlisted)).toHaveLength(2150)
    expect(toolSeeds.filter((tool) => tool.unlisted)).toHaveLength(4)
    expect(unratedSlugs).toHaveLength(2042)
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
  })

  it('keeps scout categories that already exist', () => {
    const existing = new Set(toolSeeds.filter((tool) => !SLUGS.includes(tool.slug as Slug)).map((tool) => tool.category))
    const categories: Record<Slug, string> = {
      'boski': 'Productivity',
      'elyx': 'Design',
      'tembo-bots': 'Agent builder',
      'year-of-travel': 'Productivity',
      'openwaka': 'Automation',
      'cape': 'Design',
      'hairshapely': 'Images',
      'crisp-caption': 'Video editing',
      'focallab': 'Images',
      'image-text-editor': 'Images',
      'agentivity': 'Agent builder',
      'unfraimed': 'Design',
      'aria-voice': 'Voice',
      'cadabra-ai': 'AI video',
      'instibrain': 'Productivity',
      'dashpad': 'App builder',
      'vibepilot': 'App builder',
      'cotton': 'Automation',
      'dubsync': 'Voice'
    }
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<Slug, { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
      'boski': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'elyx': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'tembo-bots': { pricingModel: 'paid', priceFromUsd: 60, hasFreeTier: false, label: '$60 and up' },
      'year-of-travel': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'openwaka': { pricingModel: 'freemium', priceFromUsd: 50, hasFreeTier: true, label: 'Free tier, then $50 and up' },
      'cape': { pricingModel: 'freemium', priceFromUsd: 10, hasFreeTier: true, label: 'Free tier, then $10 and up' },
      'hairshapely': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'crisp-caption': { pricingModel: 'freemium', priceFromUsd: 9, hasFreeTier: true, label: 'Free tier, then $9 and up' },
      'focallab': { pricingModel: 'paid', priceFromUsd: 9, hasFreeTier: false, label: '$9 and up' },
      'image-text-editor': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
      'agentivity': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'unfraimed': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'aria-voice': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
      'cadabra-ai': { pricingModel: 'paid', priceFromUsd: 26, hasFreeTier: false, label: '$26 and up' },
      'instibrain': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'dashpad': { pricingModel: 'paid', priceFromUsd: 12, hasFreeTier: false, label: '$12 and up' },
      'vibepilot': { pricingModel: 'freemium', priceFromUsd: 5, hasFreeTier: true, label: 'Free tier, then $5 and up' },
      'cotton': { pricingModel: 'paid', priceFromUsd: 15, hasFreeTier: false, label: '$15 and up' },
      'dubsync': { pricingModel: 'paid', priceFromUsd: 39.99, hasFreeTier: false, label: '$39.99 and up' }
    }
    const platforms: Record<Slug, string[]> = {
      'boski': ['iOS', 'Android', 'macOS'],
      'elyx': ['macOS', 'Windows', 'Linux'],
      'tembo-bots': ['Web', 'macOS', 'Windows', 'Linux', 'iOS'],
      'year-of-travel': ['Web'],
      'openwaka': ['Web', 'Self-hosted'],
      'cape': ['macOS'],
      'hairshapely': ['Web'],
      'crisp-caption': ['Web'],
      'focallab': ['Web'],
      'image-text-editor': ['Web'],
      'agentivity': ['Web', 'Self-hosted'],
      'unfraimed': ['Web', 'iOS'],
      'aria-voice': ['Web'],
      'cadabra-ai': ['Web'],
      'instibrain': ['Web'],
      'dashpad': ['Web'],
      'vibepilot': ['Web'],
      'cotton': ['Chrome'],
      'dubsync': ['Web', 'Android', 'API']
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
      expect(ANNUAL_BILLED_SLUGS.includes(slug as never), slug).toBe(false)
    }
    for (const slug of ['boski', 'elyx', 'year-of-travel', 'hairshapely', 'image-text-editor', 'agentivity', 'unfraimed', 'aria-voice', 'instibrain'] as const) {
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
      expect(copy, slug).not.toMatch(/PRODUCTHUNT|TAAFT|EARLYBIRD|LAUNCH30|STUDENT|PHLAUNCH/)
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
    const scoutBlock = catalog.slice(catalog.indexOf('Bot scout 2026-12-22'))
    expect(scoutBlock).not.toContain('affiliateUrl')
    expect(scoutBlock).not.toContain('camp_id')
    expect(scoutBlock).not.toContain('rel="sponsored"')
    expect(scoutBlock).not.toMatch(/status: 'active'/)
    expect(scoutBlock).not.toMatch(/\?ref=|\?via=|utm_/)
    expect(scoutBlock).toContain('SCOUTED_2026_12_22')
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
        ip: '203.0.113.60',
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
