import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { ANNUAL_BILLED_SLUGS } from './annual-billed'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'
import { READER_DISCOUNTS } from './reader-discount'

const SCOUT = '2026-12-29'
const SLUGS = [
  'prefy',
  'geotune',
  'anime-studio',
  'piero',
  'review-companion',
  'aicopal',
  'custom-song-for-you',
  'conjuro',
  'visiongrep',
  'be-outside',
  'blurt-mac',
  'openvibecut',
  'chapterbind',
  'izzzy-ai',
  '7daystyle',
  'latent-mac',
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

describe('bot scout 2026-12-29', () => {
  it('adds 16 unique unrated tools and does not reuse a slug', () => {
    expect(new Set(SLUGS).size).toBe(16)
    expect(toolSeeds.filter((tool) => SLUGS.includes(tool.slug as Slug))).toHaveLength(16)
    expect(new Set(toolSeeds.map((tool) => tool.slug)).size).toBe(toolSeeds.length)
    expect(toolSeeds).toHaveLength(2244)
    expect(toolSeeds.filter((tool) => !tool.unlisted)).toHaveLength(2240)
    expect(toolSeeds.filter((tool) => tool.unlisted)).toHaveLength(4)
    expect(unratedSlugs).toHaveLength(2132)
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
      'prefy': 'Agent builder',
      'geotune': 'SEO',
      'anime-studio': 'AI video',
      'piero': 'Productivity',
      'review-companion': 'Writing',
      'aicopal': 'Meetings',
      'custom-song-for-you': 'Music',
      'conjuro': 'Productivity',
      'visiongrep': 'Development',
      'be-outside': 'Productivity',
      'blurt-mac': 'Writing',
      'openvibecut': 'Video editing',
      'chapterbind': 'Writing',
      'izzzy-ai': 'Design',
      '7daystyle': 'Productivity',
      'latent-mac': 'Images',
    }
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<Slug, { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
      'prefy': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
      'geotune': { pricingModel: 'paid', priceFromUsd: 19, hasFreeTier: false, label: '$19 and up' },
      'anime-studio': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'piero': { pricingModel: 'paid', priceFromUsd: 49, hasFreeTier: false, label: '$49 and up' },
      'review-companion': { pricingModel: 'freemium', priceFromUsd: 9, hasFreeTier: true, label: 'Free tier, then $9 and up' },
      'aicopal': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'custom-song-for-you': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
      'conjuro': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
      'visiongrep': { pricingModel: 'free', priceFromUsd: 0, hasFreeTier: true, label: 'Free' },
      'be-outside': { pricingModel: 'freemium', priceFromUsd: 6.99, hasFreeTier: true, label: 'Free tier, then $6.99 and up' },
      'blurt-mac': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
      'openvibecut': { pricingModel: 'free', priceFromUsd: 0, hasFreeTier: true, label: 'Free' },
      'chapterbind': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
      'izzzy-ai': { pricingModel: 'free', priceFromUsd: 0, hasFreeTier: true, label: 'Free' },
      '7daystyle': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
      'latent-mac': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
    }
    const platforms: Record<Slug, string[]> = {
      'prefy': ['Web', 'macOS', 'Windows', 'Linux', 'Android'],
      'geotune': ['Web'],
      'anime-studio': ['Web'],
      'piero': ['Web'],
      'review-companion': ['Web'],
      'aicopal': ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android'],
      'custom-song-for-you': ['Web'],
      'conjuro': ['Web'],
      'visiongrep': ['macOS', 'Linux', 'CLI'],
      'be-outside': ['Web', 'iOS', 'Android'],
      'blurt-mac': ['macOS'],
      'openvibecut': ['Windows', 'macOS', 'Linux'],
      'chapterbind': ['Web'],
      'izzzy-ai': ['Web'],
      '7daystyle': ['Web'],
      'latent-mac': ['macOS'],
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
    for (const slug of ['prefy', 'anime-studio', 'aicopal', 'custom-song-for-you', 'conjuro', 'blurt-mac', 'chapterbind', '7daystyle', 'latent-mac'] as const) {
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
      expect(copy, slug).not.toMatch(/PRODUCTHUNT|TAAFT|EARLYBIRD|LAUNCH30|HUNT30|STUDENT|PHLAUNCH|METABODY24/)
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
    const scoutBlock = catalog.slice(catalog.indexOf('Bot scout 2026-12-29'))
    expect(scoutBlock).not.toContain('affiliateUrl')
    expect(scoutBlock).not.toContain('camp_id')
    expect(scoutBlock).not.toContain('rel="sponsored"')
    expect(scoutBlock).not.toMatch(/status: 'active'/)
    expect(scoutBlock).not.toMatch(/\?ref=|\?via=|utm_/)
    expect(scoutBlock).toContain('SCOUTED_2026_12_29')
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
