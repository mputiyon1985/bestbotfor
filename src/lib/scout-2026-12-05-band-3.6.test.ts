import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'

const SCOUT = '2026-12-05'
const SLUGS = [
  'acruxcore',
  'alauda',
  'aserp',
  'autx',
  'cactorial',
  'clear-catch',
  'comitia-ai',
  'custom-walking-tours',
  'design-desk',
  'formable',
  'global-attention',
  'hyperbody',
  'inkpopai',
  'k3-1-studio',
  'kllm',
  'link2slides',
  'louis-studios',
  'marquee',
  'minu',
  'monk-trade',
  'offlaneai',
  'patentdrawingsai',
  'pix2svg',
  'quickmanga',
  'receiptiq-ai',
  'riru',
  'seo-rank-fixer',
  'statementsight',
  'staysecure',
  'stlify-ai',
  'stork-live',
  'super-agent',
  'transcribepad',
  'voke-api',
  'ai-visibility-score',
  'askdaleel',
  'backdrop',
  'bot-avatar-studio',
  'byblos',
  'cantarte',
  'careerpine',
  'churchgeniuspro',
  'class-vibe',
  'co-plot',
  'daoco',
  'droid',
  'duoprompt',
  'excalideo',
  'experiential-labs',
  'geoseen',
  'glotra',
  'gluestack',
  'grammar-check-keyboard-mochi',
  'growupai',
  'hyvo',
  'jobspeeder',
  'lakewave',
  'landbase',
  'magic3d',
  'meexa',
  'myco',
  'nilyx',
  'notchy',
  'peacify',
  'prompt-to-sound',
  'pump-up',
  'punctual',
  'readapod',
  'rockdesk',
  'saucecheck',
  'sharecue',
  'squire',
  'stunlist',
  'subflowr',
  'tetri',
  'unravel-reader',
  'verity',
  'vobot-v05e-ai-voice-recorder-card-nomily',
  'voicecatch',
  'vynaroai',
  'wisperbot',
  'zeno-the-stoic',
  'zeusqa'
] as const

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

describe('bot scout 2026-12-05 rating band 3.6–3.7', () => {
  it('adds 83 unique unrated tools and does not reuse a slug', () => {
    expect(new Set(SLUGS).size).toBe(83)
    expect(toolSeeds.filter((tool) => SLUGS.includes(tool.slug as (typeof SLUGS)[number]))).toHaveLength(83)
    expect(new Set(toolSeeds.map((tool) => tool.slug)).size).toBe(toolSeeds.length)
    expect(toolSeeds).toHaveLength(1936)
    expect(toolSeeds.filter((tool) => !tool.unlisted)).toHaveLength(1932)
    expect(toolSeeds.filter((tool) => tool.unlisted)).toHaveLength(4)
    expect(unratedSlugs).toHaveLength(1824)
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
    expect(seed('acruxcore').name).toBe('AcruxCore')
    expect(seed('zeusqa').name).toBe('ZeusQA')
    for (const slug of ['marquee', 'statementsight', 'gluestack', 'peacify'] as const) {
      expect(seed(slug).longDesc, slug).toMatch(/billed annually/i)
    }
  })

  it('keeps scout categories that already exist', () => {
    const existing = new Set(toolSeeds.filter((tool) => !SLUGS.includes(tool.slug as (typeof SLUGS)[number])).map((tool) => tool.category))
    const categories: Record<(typeof SLUGS)[number], string> = {
'acruxcore': 'Development',
  'alauda': 'Automation',
  'aserp': 'SEO',
  'autx': 'Research',
  'cactorial': 'AI video',
  'clear-catch': 'Automation',
  'comitia-ai': 'Productivity',
  'custom-walking-tours': 'Automation',
  'design-desk': 'Design',
  'formable': 'Productivity',
  'global-attention': 'Research',
  'hyperbody': 'Productivity',
  'inkpopai': 'Images',
  'k3-1-studio': 'Coding assistant',
  'kllm': 'Development',
  'link2slides': 'Productivity',
  'louis-studios': 'Coding assistant',
  'marquee': 'Design',
  'minu': 'Development',
  'monk-trade': 'Research',
  'offlaneai': 'Images',
  'patentdrawingsai': 'Design',
  'pix2svg': 'Design',
  'quickmanga': 'Images',
  'receiptiq-ai': 'Productivity',
  'riru': 'Automation',
  'seo-rank-fixer': 'SEO',
  'statementsight': 'Automation',
  'staysecure': 'Development',
  'stlify-ai': 'Design',
  'stork-live': 'AI video',
  'super-agent': 'Agent builder',
  'transcribepad': 'Voice',
  'voke-api': 'Development',
  'ai-visibility-score': 'SEO',
  'askdaleel': 'Research',
  'backdrop': 'Agent builder',
  'bot-avatar-studio': 'Images',
  'byblos': 'Research',
  'cantarte': 'Music',
  'careerpine': 'Productivity',
  'churchgeniuspro': 'Productivity',
  'class-vibe': 'Vibe coding',
  'co-plot': 'Writing',
  'daoco': 'Automation',
  'droid': 'Agent builder',
  'duoprompt': 'Productivity',
  'excalideo': 'Video editing',
  'experiential-labs': 'Development',
  'geoseen': 'SEO',
  'glotra': 'Development',
  'gluestack': 'Design',
  'grammar-check-keyboard-mochi': 'Writing',
  'growupai': 'AI video',
  'hyvo': 'Automation',
  'jobspeeder': 'Automation',
  'lakewave': 'Automation',
  'landbase': 'Research',
  'magic3d': 'Design',
  'meexa': 'Chat assistant',
  'myco': 'Automation',
  'nilyx': 'Chat assistant',
  'notchy': 'Voice',
  'peacify': 'Productivity',
  'prompt-to-sound': 'Music',
  'pump-up': 'Automation',
  'punctual': 'Automation',
  'readapod': 'Research',
  'rockdesk': 'Automation',
  'saucecheck': 'Productivity',
  'sharecue': 'SEO',
  'squire': 'Agent builder',
  'stunlist': 'SEO',
  'subflowr': 'Agent builder',
  'tetri': 'Productivity',
  'unravel-reader': 'Research',
  'verity': 'Coding assistant',
  'vobot-v05e-ai-voice-recorder-card-nomily': 'Voice',
  'voicecatch': 'Productivity',
  'vynaroai': 'Productivity',
  'wisperbot': 'Chat assistant',
  'zeno-the-stoic': 'Writing',
  'zeusqa': 'Automation'
}
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<(typeof SLUGS)[number], { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
'acruxcore': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'alauda': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'aserp': {
    "pricingModel": "paid",
    "priceFromUsd": 19.99,
    "hasFreeTier": false,
    "label": "$19.99 and up"
  },
  'autx': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $49 once"
  },
  'cactorial': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $99 a year"
  },
  'clear-catch': {
    "pricingModel": "paid",
    "priceFromUsd": 69,
    "hasFreeTier": false,
    "label": "$69 and up"
  },
  'comitia-ai': {
    "pricingModel": "freemium",
    "priceFromUsd": 15,
    "hasFreeTier": true,
    "label": "Free tier, then $15 and up"
  },
  'custom-walking-tours': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$6.95 for a 24-hour pass"
  },
  'design-desk': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$49.99 once"
  },
  'formable': {
    "pricingModel": "freemium",
    "priceFromUsd": 14.99,
    "hasFreeTier": true,
    "label": "Free tier, then $14.99 and up"
  },
  'global-attention': {
    "pricingModel": "freemium",
    "priceFromUsd": 30,
    "hasFreeTier": true,
    "label": "Free tier, then $30 and up"
  },
  'hyperbody': {
    "pricingModel": "freemium",
    "priceFromUsd": 15,
    "hasFreeTier": true,
    "label": "Free tier, then $15 and up"
  },
  'inkpopai': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 and up"
  },
  'k3-1-studio': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$9.90 once"
  },
  'kllm': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'link2slides': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $6 once"
  },
  'louis-studios': {
    "pricingModel": "freemium",
    "priceFromUsd": 4.9,
    "hasFreeTier": true,
    "label": "Free tier, then $4.90 and up"
  },
  'marquee': {
    "pricingModel": "freemium",
    "priceFromUsd": 15.99,
    "hasFreeTier": true,
    "label": "Free tier, then $15.99/mo and up, billed annually"
  },
  'minu': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Top-ups from $5"
  },
  'monk-trade': {
    "pricingModel": "freemium",
    "priceFromUsd": 49,
    "hasFreeTier": true,
    "label": "Free tier, then $49 and up"
  },
  'offlaneai': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'patentdrawingsai': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $29 once"
  },
  'pix2svg': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'quickmanga': {
    "pricingModel": "paid",
    "priceFromUsd": 5.99,
    "hasFreeTier": false,
    "label": "$5.99 and up"
  },
  'receiptiq-ai': {
    "pricingModel": "freemium",
    "priceFromUsd": 1.99,
    "hasFreeTier": true,
    "label": "Free tier, then $1.99 and up"
  },
  'riru': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 and up"
  },
  'seo-rank-fixer': {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19 and up"
  },
  'statementsight': {
    "pricingModel": "paid",
    "priceFromUsd": 13.49,
    "hasFreeTier": false,
    "label": "$13.49/mo and up, billed annually"
  },
  'staysecure': {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19 and up"
  },
  'stlify-ai': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Credits from $1.99"
  },
  'stork-live': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 and up"
  },
  'super-agent': {
    "pricingModel": "freemium",
    "priceFromUsd": 14.9,
    "hasFreeTier": true,
    "label": "Free tier, then $14.90 and up"
  },
  'transcribepad': {
    "pricingModel": "freemium",
    "priceFromUsd": 19.9,
    "hasFreeTier": true,
    "label": "Free tier, then $19.90 and up"
  },
  'voke-api': {
    "pricingModel": "paid",
    "priceFromUsd": 10,
    "hasFreeTier": false,
    "label": "$10 and up"
  },
  'ai-visibility-score': {
    "pricingModel": "freemium",
    "priceFromUsd": 23.99,
    "hasFreeTier": true,
    "label": "Free tier, then $23.99 and up"
  },
  'askdaleel': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'backdrop': {
    "pricingModel": "freemium",
    "priceFromUsd": 99,
    "hasFreeTier": true,
    "label": "Free tier, then $99 and up"
  },
  'bot-avatar-studio': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then Credits from $2.99"
  },
  'byblos': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20ac249 a month"
  },
  'cantarte': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 once"
  },
  'careerpine': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $19.99 once"
  },
  'churchgeniuspro': {
    "pricingModel": "freemium",
    "priceFromUsd": 10,
    "hasFreeTier": true,
    "label": "Free tier, then $10 and up"
  },
  'class-vibe': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then Credits from $4.99"
  },
  'co-plot': {
    "pricingModel": "freemium",
    "priceFromUsd": 9,
    "hasFreeTier": true,
    "label": "Free tier, then $9 and up"
  },
  'daoco': {
    "pricingModel": "paid",
    "priceFromUsd": 49,
    "hasFreeTier": false,
    "label": "$49 and up"
  },
  'droid': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'duoprompt': {
    "pricingModel": "paid",
    "priceFromUsd": 19.99,
    "hasFreeTier": false,
    "label": "$19.99 and up"
  },
  'excalideo': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'experiential-labs': {
    "pricingModel": "freemium",
    "priceFromUsd": 20,
    "hasFreeTier": true,
    "label": "Free tier, then $20 and up"
  },
  'geoseen': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'glotra': {
    "pricingModel": "paid",
    "priceFromUsd": 28,
    "hasFreeTier": false,
    "label": "$28 and up"
  },
  'gluestack': {
    "pricingModel": "freemium",
    "priceFromUsd": 6,
    "hasFreeTier": true,
    "label": "Free tier, then $6/mo and up, billed annually"
  },
  'grammar-check-keyboard-mochi': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $4.99 a week"
  },
  'growupai': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$1.99 once"
  },
  'hyvo': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $290 a year"
  },
  'jobspeeder': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20ac27 a month"
  },
  'lakewave': {
    "pricingModel": "freemium",
    "priceFromUsd": 29,
    "hasFreeTier": true,
    "label": "Free tier, then $29 and up"
  },
  'landbase': {
    "pricingModel": "freemium",
    "priceFromUsd": 49,
    "hasFreeTier": true,
    "label": "Free tier, then $49 and up"
  },
  'magic3d': {
    "pricingModel": "freemium",
    "priceFromUsd": 19.9,
    "hasFreeTier": true,
    "label": "Free tier, then $19.90 and up"
  },
  'meexa': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20ac5.99 a month"
  },
  'myco': {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19 and up"
  },
  'nilyx': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 and up"
  },
  'notchy': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "\u20b9249 a month"
  },
  'peacify': {
    "pricingModel": "freemium",
    "priceFromUsd": 8,
    "hasFreeTier": true,
    "label": "Free tier, then $8/mo and up, billed annually"
  },
  'prompt-to-sound': {
    "pricingModel": "freemium",
    "priceFromUsd": 8,
    "hasFreeTier": true,
    "label": "Free tier, then $8 and up"
  },
  'pump-up': {
    "pricingModel": "freemium",
    "priceFromUsd": 50,
    "hasFreeTier": true,
    "label": "Free tier, then $50 and up"
  },
  'punctual': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20ac14.99 a month"
  },
  'readapod': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.9,
    "hasFreeTier": true,
    "label": "Free tier, then $9.90 and up"
  },
  'rockdesk': {
    "pricingModel": "paid",
    "priceFromUsd": 11,
    "hasFreeTier": false,
    "label": "$11 and up"
  },
  'saucecheck': {
    "pricingModel": "paid",
    "priceFromUsd": 6,
    "hasFreeTier": false,
    "label": "$6 and up"
  },
  'sharecue': {
    "pricingModel": "freemium",
    "priceFromUsd": 9,
    "hasFreeTier": true,
    "label": "Free tier, then $9 and up"
  },
  'squire': {
    "pricingModel": "paid",
    "priceFromUsd": 20,
    "hasFreeTier": false,
    "label": "$20 and up"
  },
  'stunlist': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $9 once"
  },
  'subflowr': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20b9291 a month"
  },
  'tetri': {
    "pricingModel": "freemium",
    "priceFromUsd": 6,
    "hasFreeTier": true,
    "label": "Free tier, then $6 and up"
  },
  'unravel-reader': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 and up"
  },
  'verity': {
    "pricingModel": "freemium",
    "priceFromUsd": 40,
    "hasFreeTier": true,
    "label": "Free tier, then $40 and up"
  },
  'vobot-v05e-ai-voice-recorder-card-nomily': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $109.99 once"
  },
  'voicecatch': {
    "pricingModel": "freemium",
    "priceFromUsd": 6,
    "hasFreeTier": true,
    "label": "Free tier, then $6 and up"
  },
  'vynaroai': {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19 and up"
  },
  'wisperbot': {
    "pricingModel": "freemium",
    "priceFromUsd": 15,
    "hasFreeTier": true,
    "label": "Free tier, then $15 and up"
  },
  'zeno-the-stoic': {
    "pricingModel": "freemium",
    "priceFromUsd": 4.99,
    "hasFreeTier": true,
    "label": "Free tier, then $4.99 and up"
  },
  'zeusqa': {
    "pricingModel": "freemium",
    "priceFromUsd": 39,
    "hasFreeTier": true,
    "label": "Free tier, then $39 and up"
  }
}
    const platforms: Record<(typeof SLUGS)[number], string[]> = {
'acruxcore': ['Web'],
  'alauda': ['Web'],
  'aserp': ['Web'],
  'autx': ['Web'],
  'cactorial': ['macOS'],
  'clear-catch': ['Web'],
  'comitia-ai': ['Web'],
  'custom-walking-tours': ['Web'],
  'design-desk': ['Web'],
  'formable': ['Web'],
  'global-attention': ['Web'],
  'hyperbody': ['Web'],
  'inkpopai': ['Web'],
  'k3-1-studio': ['Web'],
  'kllm': [],
  'link2slides': ['Web'],
  'louis-studios': ['Web'],
  'marquee': ['Web'],
  'minu': ['Web'],
  'monk-trade': ['Web'],
  'offlaneai': ['Web'],
  'patentdrawingsai': ['Web'],
  'pix2svg': ['Web'],
  'quickmanga': ['Web'],
  'receiptiq-ai': ['Web'],
  'riru': ['Web'],
  'seo-rank-fixer': ['Web'],
  'statementsight': ['Web'],
  'staysecure': ['Web'],
  'stlify-ai': ['Web'],
  'stork-live': ['Web'],
  'super-agent': ['Web'],
  'transcribepad': ['Web'],
  'voke-api': ['Web'],
  'ai-visibility-score': ['Web'],
  'askdaleel': ['Web'],
  'backdrop': ['Web'],
  'bot-avatar-studio': ['Web'],
  'byblos': ['Web'],
  'cantarte': ['Web'],
  'careerpine': ['Web'],
  'churchgeniuspro': ['Web'],
  'class-vibe': ['Web'],
  'co-plot': ['Web'],
  'daoco': ['Web'],
  'droid': [],
  'duoprompt': ['iOS'],
  'excalideo': ['Web'],
  'experiential-labs': ['Web'],
  'geoseen': ['Web'],
  'glotra': ['Web'],
  'gluestack': ['Web'],
  'grammar-check-keyboard-mochi': ['iOS'],
  'growupai': ['Web'],
  'hyvo': ['Web'],
  'jobspeeder': ['Web'],
  'lakewave': ['Web'],
  'landbase': ['Web'],
  'magic3d': ['Web'],
  'meexa': ['Web'],
  'myco': ['Web'],
  'nilyx': ['Web'],
  'notchy': ['Web'],
  'peacify': ['Web'],
  'prompt-to-sound': ['Web'],
  'pump-up': ['Web'],
  'punctual': ['Web'],
  'readapod': ['Web'],
  'rockdesk': ['Web'],
  'saucecheck': ['iOS'],
  'sharecue': ['Web'],
  'squire': ['Web'],
  'stunlist': ['Web'],
  'subflowr': ['Web'],
  'tetri': ['Web'],
  'unravel-reader': ['Web'],
  'verity': ['Web'],
  'vobot-v05e-ai-voice-recorder-card-nomily': ['Web'],
  'voicecatch': ['macOS', 'Windows'],
  'vynaroai': ['Web'],
  'wisperbot': ['Web'],
  'zeno-the-stoic': ['iOS'],
  'zeusqa': ['Web']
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
    }
    for (const slug of ['byblos', 'jobspeeder', 'meexa', 'notchy', 'punctual', 'subflowr'] as const) {
      expect(seed(slug).longDesc + seed(slug).shortDesc, slug).not.toMatch(/\$\d/)
      expect(seed(slug).priceFromUsd, slug).toBeNull()
    }
  })

  it('does not store public vendor offers as reader deals', () => {
    for (const slug of SLUGS) {
      const tool = seed(slug)
      const copy = tool.shortDesc + ' ' + tool.longDesc
      expect(copy, slug).not.toMatch(/exclusive|reader deal|member code|BestBotFor code/i)
      expect(tool.fits, slug).toEqual([])
    }
  })

  it('leaves the new tools on the empty affiliate', () => {
    expect(APPROVED_ACTIVE_AFFILIATES).toEqual(['elevenlabs', 'synthesia', 'descript', 'murf', 'papermark', 'docsalot', 'sendr', 'julius-ai', 'context-dev', 'videco', 'getimg', 'rankfender', 'polylane', 'snapdub', 'authoric-ai', 'deed-page', 'nexscope', 'clipflux', 'aisma', 'gen-new', 'burncaps', 'joonoo-art', 'perfos'])
    expect(APPROVED_ACTIVE_AFFILIATES).toHaveLength(23)
    expect(PREPARED_AFFILIATE_SLUGS).toEqual(['elevenlabs', 'synthesia', 'descript', 'murf', 'papermark', 'docsalot', 'sendr', 'julius-ai', 'context-dev', 'videco', 'getimg', 'rankfender', 'polylane', 'snapdub', 'authoric-ai', 'deed-page', 'nexscope', 'clipflux', 'aisma', 'gen-new', 'burncaps', 'joonoo-art', 'perfos', 'writesonic', 'lovable'])
    for (const slug of SLUGS) {
      expect(APPROVED_ACTIVE_AFFILIATES, slug).not.toContain(slug)
      expect(PREPARED_AFFILIATE_SLUGS as readonly string[], slug).not.toContain(slug)
      expect(seed(slug).affiliate, slug).toEqual(NONE)
      expect(servesAffiliateLink(slug, null, seed(slug).affiliate.status), slug).toBe(false)
    }
    const catalog = readFileSync(new URL('../data/catalog.ts', import.meta.url), 'utf8')
    const scoutBlock = catalog.slice(catalog.indexOf('rating band 3.6–3.7'))
    expect(scoutBlock).not.toContain('affiliateUrl')
    expect(scoutBlock).not.toContain('camp_id')
    expect(scoutBlock).not.toContain('rel="sponsored"')
    expect(scoutBlock).not.toMatch(/status: 'active'/)
    expect(scoutBlock).not.toMatch(/\?ref=|\?via=|utm_/)
    expect(scoutBlock).not.toContain('BLACKFRIDAY')
    expect(scoutBlock).toContain('SCOUTED_2026_12_05')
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
      expect(head.location, slug).not.toMatch(/affiliate|rewardful|camp_id|cello|endorsely|im_ref|via=|ref=|creators|sponsored/)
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
      expect(get.location, slug).not.toMatch(/rewardful|camp_id|cello|endorsely|im_ref|via=|ref=|creators|sponsored/)
      expect(get.click?.affiliate, slug).toBe(false)
      expect(get.click?.subIdParam, slug).toBeNull()
    }
  })
})
