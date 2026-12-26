import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { ANNUAL_BILLED_SLUGS } from './annual-billed'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'
import { READER_DISCOUNTS } from './reader-discount'

const SCOUT = '2026-12-18'
const SLUGS = [
  'layerpx',
  'ateve',
  'vocci',
  'evalrouter',
  'plumbline',
  'sidechime',
  'block-dreamer',
  'enrichly',
  'recommendgap',
  'ai-fruit-drama-generator',
  'selfsia',
  'remipop',
  'plotbird',
  'lumiying',
  'netgenuine',
  'postcapy',
  'interweave',
  'xpost',
  'testee',
  'adrate',
  'mvgenerator',
  'dark-studio',
  'scafli',
  'calibracall',
  'grumpy-frenchie',
  'ai-m-fine',
  'de-ai-text',
  'buy-and-charter',
  'macswarm',
  'plotix',
  'picraft',
  'audibloom',
  'landscapecraft',
  'speedhumanizer',
  'movelume',
  'coauthor',
  'fixture',
  'dijitalikiz',
  'wowenhance',
  'piper-budgets',
  'fasil-ai',
  'kwizai',
  'sonomidi',
  'imagetopsd',
  'replyful',
  'anychat',
  'ai-short-drama'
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

describe('bot scout 2026-12-18', () => {
  it('adds 47 unique unrated tools and does not reuse a slug', () => {
    expect(new Set(SLUGS).size).toBe(47)
    expect(toolSeeds.filter((tool) => SLUGS.includes(tool.slug as Slug))).toHaveLength(47)
    expect(new Set(toolSeeds.map((tool) => tool.slug)).size).toBe(toolSeeds.length)
    expect(toolSeeds).toHaveLength(2184)
    expect(toolSeeds.filter((tool) => !tool.unlisted)).toHaveLength(2180)
    expect(toolSeeds.filter((tool) => tool.unlisted)).toHaveLength(4)
    expect(unratedSlugs).toHaveLength(2072)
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
    expect(seed('ai-fruit-drama-generator').url).toBe('https://aifruit.video/ai-fruit-drama')
    expect(seed('selfsia').url).toBe('https://selfsia.com/en-eu')
    expect(seed('lumiying').url).toBe('https://lumiying.com/tools/ai-video-generator')
    expect(seed('netgenuine').url).toBe('https://netprojects.com/netgenuine-ai-detection')
    expect(seed('adrate').url).toBe('https://www.adrate.io/en')
    expect(seed('picraft').url).toBe('https://www.picraft.ai/create/photo-trend-maker')
    expect(seed('movelume').url).toBe('https://movelume.com/video')
    expect(seed('dijitalikiz').url).toBe('https://dijitalikiz.app/en')
  })

  it('keeps scout categories that already exist', () => {
    const existing = new Set(toolSeeds.filter((tool) => !SLUGS.includes(tool.slug as Slug)).map((tool) => tool.category))
    const categories: Record<Slug, string> = {
  'layerpx': 'Productivity',
  'ateve': 'Development',
  'vocci': 'Meetings',
  'evalrouter': 'Development',
  'plumbline': 'Development',
  'sidechime': 'Automation',
  'block-dreamer': 'Game development',
  'enrichly': 'Images',
  'recommendgap': 'SEO',
  'ai-fruit-drama-generator': 'AI video',
  'selfsia': 'Productivity',
  'remipop': 'AI video',
  'plotbird': 'Research',
  'lumiying': 'AI video',
  'netgenuine': 'Writing',
  'postcapy': 'Automation',
  'interweave': 'Agent builder',
  'xpost': 'Automation',
  'testee': 'Productivity',
  'adrate': 'Automation',
  'mvgenerator': 'AI video',
  'dark-studio': 'Video editing',
  'scafli': 'Productivity',
  'calibracall': 'Voice',
  'grumpy-frenchie': 'Chat assistant',
  'ai-m-fine': 'Chat assistant',
  'de-ai-text': 'Writing',
  'buy-and-charter': 'Research',
  'macswarm': 'Development',
  'plotix': 'Development',
  'picraft': 'Images',
  'audibloom': 'Voice',
  'landscapecraft': 'Design',
  'speedhumanizer': 'Writing',
  'movelume': 'AI video',
  'coauthor': 'Writing',
  'fixture': 'Automation',
  'dijitalikiz': 'AI video',
  'wowenhance': 'Images',
  'piper-budgets': 'Productivity',
  'fasil-ai': 'AI video',
  'kwizai': 'Productivity',
  'sonomidi': 'Music',
  'imagetopsd': 'Design',
  'replyful': 'Automation',
  'anychat': 'Chat assistant',
  'ai-short-drama': 'AI video'
    }
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<Slug, { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
  'layerpx': { pricingModel: 'freemium', priceFromUsd: 29, hasFreeTier: true, label: 'Free tier, then $29 and up' },
  'ateve': { pricingModel: 'freemium', priceFromUsd: 20, hasFreeTier: true, label: 'Free tier, then $20 and up' },
  'vocci': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'evalrouter': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'plumbline': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'sidechime': { pricingModel: 'freemium', priceFromUsd: 49, hasFreeTier: true, label: 'Free tier, then $49 and up' },
  'block-dreamer': { pricingModel: 'paid', priceFromUsd: 9.99, hasFreeTier: false, label: '$9.99 and up' },
  'enrichly': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'recommendgap': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'ai-fruit-drama-generator': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'selfsia': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'remipop': { pricingModel: 'paid', priceFromUsd: 19.9, hasFreeTier: false, label: '$19.90 and up' },
  'plotbird': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'lumiying': { pricingModel: 'paid', priceFromUsd: 15, hasFreeTier: false, label: '$15 and up' },
  'netgenuine': { pricingModel: 'freemium', priceFromUsd: 9, hasFreeTier: true, label: 'Free tier, then $9 and up' },
  'postcapy': { pricingModel: 'paid', priceFromUsd: 15, hasFreeTier: false, label: '$15 and up' },
  'interweave': { pricingModel: 'free', priceFromUsd: null, hasFreeTier: true, label: 'Free' },
  'xpost': { pricingModel: 'paid', priceFromUsd: 12, hasFreeTier: false, label: '$12 and up' },
  'testee': { pricingModel: 'paid', priceFromUsd: 149, hasFreeTier: false, label: '$149 and up' },
  'adrate': { pricingModel: 'freemium', priceFromUsd: 19.99, hasFreeTier: true, label: 'Free tier, then $19.99 and up' },
  'mvgenerator': { pricingModel: 'paid', priceFromUsd: 19.9, hasFreeTier: false, label: '$19.90 and up' },
  'dark-studio': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'scafli': { pricingModel: 'paid', priceFromUsd: 19.99, hasFreeTier: false, label: '$19.99 and up' },
  'calibracall': { pricingModel: 'freemium', priceFromUsd: 99, hasFreeTier: true, label: 'Free tier, then $99 and up' },
  'grumpy-frenchie': { pricingModel: 'freemium', priceFromUsd: 9.99, hasFreeTier: true, label: 'Free tier, then $9.99 and up' },
  'ai-m-fine': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'de-ai-text': { pricingModel: 'paid', priceFromUsd: 9.99, hasFreeTier: false, label: '$9.99 and up' },
  'buy-and-charter': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'macswarm': { pricingModel: 'paid', priceFromUsd: 99, hasFreeTier: false, label: '$99 and up' },
  'plotix': { pricingModel: 'freemium', priceFromUsd: 12, hasFreeTier: true, label: 'Free tier, then $12 and up' },
  'picraft': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'audibloom': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'landscapecraft': { pricingModel: 'paid', priceFromUsd: 9.99, hasFreeTier: false, label: '$9.99 and up' },
  'speedhumanizer': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'movelume': { pricingModel: 'paid', priceFromUsd: 14.99, hasFreeTier: false, label: '$14.99 and up' },
  'coauthor': { pricingModel: 'freemium', priceFromUsd: 5.99, hasFreeTier: true, label: 'Free tier, then $5.99 and up' },
  'fixture': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'dijitalikiz': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'wowenhance': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'piper-budgets': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'fasil-ai': { pricingModel: 'freemium', priceFromUsd: null, hasFreeTier: true, label: 'Free tier, paid plans available' },
  'kwizai': { pricingModel: 'freemium', priceFromUsd: 12, hasFreeTier: true, label: 'Free tier, then $12 and up' },
  'sonomidi': { pricingModel: 'paid', priceFromUsd: 9.9, hasFreeTier: false, label: '$9.90 and up' },
  'imagetopsd': { pricingModel: 'freemium', priceFromUsd: 9.9, hasFreeTier: true, label: 'Free tier, then $9.90 and up' },
  'replyful': { pricingModel: 'paid', priceFromUsd: null, hasFreeTier: false, label: 'Paid' },
  'anychat': { pricingModel: 'paid', priceFromUsd: 5, hasFreeTier: false, label: '$5 and up' },
  'ai-short-drama': { pricingModel: 'paid', priceFromUsd: 29.99, hasFreeTier: false, label: '$29.99 and up' }
    }
    const platforms: Record<Slug, string[]> = {
  'layerpx': ['Web'],
  'ateve': ['Web', 'API'],
  'vocci': ['macOS', 'Windows'],
  'evalrouter': ['Web', 'API'],
  'plumbline': ['Web', 'API'],
  'sidechime': ['Web'],
  'block-dreamer': ['Web'],
  'enrichly': ['Web'],
  'recommendgap': ['Web'],
  'ai-fruit-drama-generator': ['Web'],
  'selfsia': ['Web'],
  'remipop': ['Web'],
  'plotbird': ['Web'],
  'lumiying': ['Web'],
  'netgenuine': ['Web', 'Chrome', 'API'],
  'postcapy': ['Web', 'API'],
  'interweave': ['macOS', 'Windows'],
  'xpost': ['Web', 'API'],
  'testee': ['Web', 'API'],
  'adrate': ['Web'],
  'mvgenerator': ['Web'],
  'dark-studio': ['macOS'],
  'scafli': ['Web'],
  'calibracall': ['Web', 'API'],
  'grumpy-frenchie': ['iOS', 'Android'],
  'ai-m-fine': ['Web'],
  'de-ai-text': ['Web'],
  'buy-and-charter': ['Web'],
  'macswarm': ['Web', 'API'],
  'plotix': ['Web'],
  'picraft': ['Web'],
  'audibloom': ['Web'],
  'landscapecraft': ['Web'],
  'speedhumanizer': ['Web', 'API'],
  'movelume': ['Web'],
  'coauthor': ['macOS'],
  'fixture': ['Web', 'API'],
  'dijitalikiz': ['Web', 'API'],
  'wowenhance': ['Web', 'iOS', 'Android'],
  'piper-budgets': ['Web'],
  'fasil-ai': ['Web'],
  'kwizai': ['Web'],
  'sonomidi': ['Web'],
  'imagetopsd': ['Web'],
  'replyful': ['Web'],
  'anychat': ['Web'],
  'ai-short-drama': ['Web']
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
    for (const slug of ['vocci', 'evalrouter', 'plumbline', 'enrichly', 'recommendgap', 'ai-fruit-drama-generator', 'selfsia', 'plotbird', 'interweave', 'dark-studio', 'ai-m-fine', 'buy-and-charter', 'picraft', 'audibloom', 'speedhumanizer', 'fixture', 'dijitalikiz', 'wowenhance', 'piper-budgets', 'fasil-ai', 'replyful'] as const) {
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
    const scoutBlock = catalog.slice(catalog.indexOf('Bot scout 2026-12-18'))
    expect(scoutBlock).not.toContain('affiliateUrl')
    expect(scoutBlock).not.toContain('camp_id')
    expect(scoutBlock).not.toContain('rel="sponsored"')
    expect(scoutBlock).not.toMatch(/status: 'active'/)
    expect(scoutBlock).not.toMatch(/\?ref=|\?via=|utm_/)
    expect(scoutBlock).toContain('SCOUTED_2026_12_18')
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
