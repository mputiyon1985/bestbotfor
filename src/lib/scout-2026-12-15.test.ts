import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { ANNUAL_BILLED_SLUGS } from './annual-billed'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'
import { READER_DISCOUNTS } from './reader-discount'

const SCOUT = '2026-12-15'
const SLUGS = [
  'dfirst',
  'filament',
  'lumier',
  'croct-audit',
  'brandy',
  'voyager-studio',
  'doc2doodle',
  'teams-facilitator',
  'clearwatermark',
  'viralhunt',
  'attackerview',
  'atlantic-ai',
  'reads-me',
  'most-loved-product',
  'aimangatranslator-online',
  'imagecombiner',
  'tadayoo-wishes-generator',
  'aisantavideo',
  'cyera-dspm'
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

describe('bot scout 2026-12-15', () => {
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
    expect(seed('tadayoo-wishes-generator').url).toBe('https://tadayoo.com/wishes-generator/')
    expect(seed('cyera-dspm').url).toBe('https://www.cyera.com/platform/dspm')
    expect(seed('lumier').url).toBe('https://www.lumier.ai')
    expect(seed('voyager-studio').url).not.toBe(seed('voyager-fm').url)
  })

  it('keeps scout categories that already exist', () => {
    const existing = new Set(toolSeeds.filter((tool) => !SLUGS.includes(tool.slug as Slug)).map((tool) => tool.category))
    const categories: Record<Slug, string> = {
  'dfirst': 'Design',
  'filament': 'Chat assistant',
  'lumier': 'AI video',
  'croct-audit': 'Research',
  'brandy': 'SEO',
  'voyager-studio': 'AI video',
  'doc2doodle': 'AI video',
  'teams-facilitator': 'Meetings',
  'clearwatermark': 'Images',
  'viralhunt': 'Automation',
  'attackerview': 'Development',
  'atlantic-ai': 'Coding assistant',
  'reads-me': 'Writing',
  'most-loved-product': 'Productivity',
  'aimangatranslator-online': 'Images',
  'imagecombiner': 'Images',
  'tadayoo-wishes-generator': 'Writing',
  'aisantavideo': 'AI video',
  'cyera-dspm': 'Development'
    }
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<Slug, { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
  'dfirst': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'filament': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'lumier': { pricingModel: 'freemium', priceFromUsd: 19, hasFreeTier: true, label: 'Free tier, then $19 and up' },
  'croct-audit': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'brandy': { pricingModel: 'paid', priceFromUsd: 100, hasFreeTier: false, label: '$100 and up' },
  'voyager-studio': { pricingModel: 'freemium', priceFromUsd: 19, hasFreeTier: true, label: 'Free tier, then $19 and up' },
  'doc2doodle': { pricingModel: 'paid', priceFromUsd: 9.99, hasFreeTier: false, label: '$9.99 and up' },
  'teams-facilitator': { pricingModel: 'freemium', priceFromUsd: 50, hasFreeTier: true, label: 'Free tier, then $50 and up' },
  'clearwatermark': { pricingModel: 'paid', priceFromUsd: 4.99, hasFreeTier: false, label: '$4.99 and up' },
  'viralhunt': { pricingModel: 'freemium', priceFromUsd: 29, hasFreeTier: true, label: 'Free tier, then $29 and up' },
  'attackerview': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'atlantic-ai': { pricingModel: 'paid', priceFromUsd: 29, hasFreeTier: false, label: '$29 and up' },
  'reads-me': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'most-loved-product': { pricingModel: 'paid', priceFromUsd: 15, hasFreeTier: false, label: '$15 and up' },
  'aimangatranslator-online': { pricingModel: 'paid', priceFromUsd: 9.9, hasFreeTier: false, label: '$9.90 and up' },
  'imagecombiner': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'tadayoo-wishes-generator': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'aisantavideo': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'cyera-dspm': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' }
    }
    const platforms: Record<Slug, string[]> = {
  'dfirst': ['Web'],
  'filament': ['Web', 'macOS', 'Windows', 'iOS', 'Android'],
  'lumier': ['Web'],
  'croct-audit': ['Web'],
  'brandy': ['Web'],
  'voyager-studio': ['Web', 'macOS', 'Windows', 'Linux', 'API'],
  'doc2doodle': ['Web'],
  'teams-facilitator': ['Web'],
  'clearwatermark': ['Web'],
  'viralhunt': ['Web'],
  'attackerview': ['Web'],
  'atlantic-ai': ['Web', 'GitHub'],
  'reads-me': ['Web', 'iOS'],
  'most-loved-product': ['Web', 'API'],
  'aimangatranslator-online': ['Web'],
  'imagecombiner': ['Web'],
  'tadayoo-wishes-generator': ['Web'],
  'aisantavideo': ['Web'],
  'cyera-dspm': ['Web']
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
    for (const slug of ['filament', 'croct-audit', 'attackerview', 'reads-me', 'tadayoo-wishes-generator', 'cyera-dspm'] as const) {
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
      expect(copy, slug).not.toMatch(/PRODUCTHUNT|ASSISTANT|TAAFT|EARLYBIRD|STUDENT/)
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
    const scoutBlock = catalog.slice(catalog.indexOf('Bot scout 2026-12-15'))
    expect(scoutBlock).not.toContain('affiliateUrl')
    expect(scoutBlock).not.toContain('camp_id')
    expect(scoutBlock).not.toContain('rel="sponsored"')
    expect(scoutBlock).not.toMatch(/status: 'active'/)
    expect(scoutBlock).not.toMatch(/\?ref=|\?via=|utm_/)
    expect(scoutBlock).toContain('SCOUTED_2026_12_15')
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
        ip: '203.0.113.59',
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
