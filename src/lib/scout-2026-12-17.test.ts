import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { ANNUAL_BILLED_SLUGS } from './annual-billed'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'
import { READER_DISCOUNTS } from './reader-discount'

const SCOUT = '2026-12-17'
const SLUGS = [
  'g-mos',
  'kea-heard-labs',
  'sparrowcrm',
  'sunflower-mail',
  'solid-labs',
  'zots',
  'artifactry',
  'hostomatic',
  'humanizegpt',
  'newsbound',
  'chophub',
  'digital-maker-ai',
  'skuggi',
  'raterdesk',
  'tnuki',
  'dataford',
  'erpclimb',
  'opus-rank',
  'headbop-maker',
  'askjeevanguru',
  'papergarden',
  'lin-says',
  'astrocartographymap',
  'rehearsalbuddy',
  'superfunnel',
  'pastequill',
  'oraton',
  'easelpaw',
  'pwr-build',
  'character-turnaround-ai',
  'quotient',
  'contenttosocial',
  'makealbum'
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

describe('bot scout 2026-12-17', () => {
  it('adds 33 unique unrated tools and does not reuse a slug', () => {
    expect(new Set(SLUGS).size).toBe(33)
    expect(toolSeeds.filter((tool) => SLUGS.includes(tool.slug as Slug))).toHaveLength(33)
    expect(new Set(toolSeeds.map((tool) => tool.slug)).size).toBe(toolSeeds.length)
    expect(toolSeeds).toHaveLength(2137)
    expect(toolSeeds.filter((tool) => !tool.unlisted)).toHaveLength(2133)
    expect(toolSeeds.filter((tool) => tool.unlisted)).toHaveLength(4)
    expect(unratedSlugs).toHaveLength(2025)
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
    expect(seed('g-mos').url).toBe('https://g-mos.com/product-feed-image-editor')
    expect(seed('raterdesk').url).toBe('https://raterdesk.com/en')
    expect(seed('rehearsalbuddy').url).toBe('https://rehearsalbuddyapp.com/index-en.html')
    expect(seed('solid-labs').url).not.toBe(seed('solid').url)
  })

  it('keeps scout categories that already exist', () => {
    const existing = new Set(toolSeeds.filter((tool) => !SLUGS.includes(tool.slug as Slug)).map((tool) => tool.category))
    const categories: Record<Slug, string> = {
  'g-mos': 'Design',
  'kea-heard-labs': 'Meetings',
  'sparrowcrm': 'Automation',
  'sunflower-mail': 'Productivity',
  'solid-labs': 'AI video',
  'zots': 'Development',
  'artifactry': 'Productivity',
  'hostomatic': 'Automation',
  'humanizegpt': 'Writing',
  'newsbound': 'Automation',
  'chophub': 'Video editing',
  'digital-maker-ai': 'AI video',
  'skuggi': 'Coding assistant',
  'raterdesk': 'Productivity',
  'tnuki': 'Research',
  'dataford': 'Productivity',
  'erpclimb': 'Productivity',
  'opus-rank': 'SEO',
  'headbop-maker': 'AI video',
  'askjeevanguru': 'Chat assistant',
  'papergarden': 'Images',
  'lin-says': 'Voice',
  'astrocartographymap': 'Productivity',
  'rehearsalbuddy': 'Voice',
  'superfunnel': 'Site builder',
  'pastequill': 'Research',
  'oraton': 'Voice',
  'easelpaw': 'Images',
  'pwr-build': 'Game development',
  'character-turnaround-ai': 'Images',
  'quotient': 'Automation',
  'contenttosocial': 'Automation',
  'makealbum': 'Images'
    }
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<Slug, { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
  'g-mos': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'kea-heard-labs': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'sparrowcrm': { pricingModel: 'freemium', priceFromUsd: 19, hasFreeTier: true, label: 'Free tier, then $19 and up' },
  'sunflower-mail': { pricingModel: 'freemium', priceFromUsd: 10, hasFreeTier: true, label: 'Free tier, then $10 and up' },
  'solid-labs': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'zots': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'artifactry': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'hostomatic': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'humanizegpt': { pricingModel: 'freemium', priceFromUsd: 7.99, hasFreeTier: true, label: 'Free tier, then $7.99 and up' },
  'newsbound': { pricingModel: 'paid', priceFromUsd: 2000, hasFreeTier: false, label: '$2,000 and up' },
  'chophub': { pricingModel: 'freemium', priceFromUsd: 15, hasFreeTier: true, label: 'Free tier, then $15 and up' },
  'digital-maker-ai': { pricingModel: 'freemium', priceFromUsd: 29, hasFreeTier: true, label: 'Free tier, then $29 and up' },
  'skuggi': { pricingModel: 'paid', priceFromUsd: 50, hasFreeTier: false, label: '$50 and up' },
  'raterdesk': { pricingModel: 'freemium', priceFromUsd: 14, hasFreeTier: true, label: 'Free tier, then $14 and up' },
  'tnuki': { pricingModel: 'freemium', priceFromUsd: 150, hasFreeTier: true, label: 'Free tier, then $150 and up' },
  'dataford': { pricingModel: 'freemium', priceFromUsd: 29, hasFreeTier: true, label: 'Free tier, then $29 and up' },
  'erpclimb': { pricingModel: 'freemium', priceFromUsd: 29, hasFreeTier: true, label: 'Free tier, then $29 and up' },
  'opus-rank': { pricingModel: 'paid', priceFromUsd: 19.9, hasFreeTier: false, label: '$19.90 and up' },
  'headbop-maker': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'askjeevanguru': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'papergarden': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'lin-says': { pricingModel: 'freemium', priceFromUsd: 6, hasFreeTier: true, label: 'Free tier, then $6 and up' },
  'astrocartographymap': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'rehearsalbuddy': { pricingModel: 'paid', priceFromUsd: 7.99, hasFreeTier: false, label: '$7.99 and up' },
  'superfunnel': { pricingModel: 'paid', priceFromUsd: 500, hasFreeTier: false, label: '$500 and up' },
  'pastequill': { pricingModel: 'freemium', priceFromUsd: 12, hasFreeTier: true, label: 'Free tier, then $12 and up' },
  'oraton': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'easelpaw': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'pwr-build': { pricingModel: 'freemium', priceFromUsd: 19, hasFreeTier: true, label: 'Free tier, then $19 and up' },
  'character-turnaround-ai': { pricingModel: 'paid', priceFromUsd: 9.9, hasFreeTier: false, label: '$9.90 and up' },
  'quotient': { pricingModel: 'freemium', priceFromUsd: 49, hasFreeTier: true, label: 'Free tier, then $49 and up' },
  'contenttosocial': { pricingModel: 'paid', priceFromUsd: 45, hasFreeTier: false, label: '$45 and up' },
  'makealbum': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' }
    }
    const platforms: Record<Slug, string[]> = {
  'g-mos': ['Web'],
  'kea-heard-labs': ['Web'],
  'sparrowcrm': ['Web', 'API'],
  'sunflower-mail': ['iOS'],
  'solid-labs': ['Web', 'API'],
  'zots': ['macOS'],
  'artifactry': ['Web', 'API'],
  'hostomatic': ['Web', 'iOS', 'Android'],
  'humanizegpt': ['Web'],
  'newsbound': ['Web'],
  'chophub': ['Web'],
  'digital-maker-ai': ['Web', 'API'],
  'skuggi': ['Web', 'GitHub'],
  'raterdesk': ['Web', 'Chrome'],
  'tnuki': ['Web'],
  'dataford': ['Web'],
  'erpclimb': ['Web'],
  'opus-rank': ['Web'],
  'headbop-maker': ['Web'],
  'askjeevanguru': ['Web'],
  'papergarden': ['Web'],
  'lin-says': ['Web', 'API'],
  'astrocartographymap': ['Web'],
  'rehearsalbuddy': ['Web', 'iOS', 'Android'],
  'superfunnel': ['Web', 'API'],
  'pastequill': ['Web'],
  'oraton': ['Web', 'iOS', 'Android'],
  'easelpaw': ['Web'],
  'pwr-build': ['Web'],
  'character-turnaround-ai': ['Web'],
  'quotient': ['Web', 'API'],
  'contenttosocial': ['Web'],
  'makealbum': ['Web']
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
    for (const slug of ['g-mos', 'kea-heard-labs', 'solid-labs', 'zots', 'artifactry', 'hostomatic', 'headbop-maker', 'askjeevanguru', 'papergarden', 'astrocartographymap', 'oraton', 'easelpaw', 'makealbum'] as const) {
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
      expect(copy, slug).not.toMatch(/PRODUCTHUNT|TAAFT|EARLYBIRD|LAUNCH30|STUDENT/)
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
    const scoutBlock = catalog.slice(catalog.indexOf('Bot scout 2026-12-17'))
    expect(scoutBlock).not.toContain('affiliateUrl')
    expect(scoutBlock).not.toContain('camp_id')
    expect(scoutBlock).not.toContain('rel="sponsored"')
    expect(scoutBlock).not.toMatch(/status: 'active'/)
    expect(scoutBlock).not.toMatch(/\?ref=|\?via=|utm_/)
    expect(scoutBlock).toContain('SCOUTED_2026_12_17')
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
