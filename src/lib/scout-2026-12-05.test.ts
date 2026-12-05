import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'

const SCOUT = '2026-12-05'
const SLUGS = [
  'actual-ai',
  'ai-object-remover',
  'askdoozy',
  'atelier',
  'caelario',
  'distill-by-neuralyn',
  'dolcenota',
  'draftlikeyou',
  'easy-write',
  'elkdesk',
  'eqlo',
  'flowloop',
  'free-ai-image-editor',
  'fridgefree',
  'funding-flow',
  'gaple',
  'generaition-headshots',
  'gitdb',
  'gpt-image-playground',
  'litmus-nvr',
  'lookerpulse-ai',
  'mcpapi',
  'mevvcrew',
  'nepvox',
  'nicescribe',
  'omnistax',
  'opul',
  'pastepile',
  'phanera',
  'photo2vector',
  'phototosticker-maker',
  'pickskill',
  'pixelup',
  'promptjury',
  'propello',
  'quizbot-ai',
  'resumark',
  'second-slice',
  'semanticos',
  'semchat',
  'skymind-travel',
  'tewago',
  'toolifyhub-tools',
  'vocal-remover',
  'wafflenote',
  'workllm',
  'zealel',
  'actor-studio',
  'ai-citation-tracker',
  'ai-mic-quality-checker',
  'ai-texture',
  'aifetchly',
  'airbin',
  'auditmatic',
  'aupply',
  'bigvu',
  'boom-design',
  'chatmakky',
  'cliche-killer',
  'clip-vuno',
  'code-carta',
  'compilecraft-code',
  'core-loop',
  'cute-outfits-ai',
  'dockito',
  'dualx-ai',
  'efortis-ai',
  'even',
  'ferrow',
  'finer-split',
  'frisbi',
  'gableplan',
  'gozy',
  'gvid',
  'hopleads',
  'ilovegpt',
  'inclipp',
  'ivory',
  'jobclip-ai',
  'kove',
  'kuriko',
  'langtown',
  'linkedai',
  'localhero-ai',
  'lyricfast',
  'mai-transcribe-2-5',
  'megabrain',
  'meshmind',
  'mockuplabs',
  'movalune-ai',
  'nuxa',
  'openenvoy',
  'orbs',
  'outmcp',
  'pageindex',
  'promptvise',
  'qodecheck',
  'raomusic',
  'referat',
  'regentis',
  'renewal360',
  'rift-ds',
  'seo-ai-pro',
  'seoai',
  'shopify-store-ai-visibility-self-check-f',
  'shortlistd',
  'silixon',
  'slashforms',
  'sollestro',
  'stet',
  'subora',
  'tailwing',
  'tinypivot-mcp',
  'tinytranscript',
  'tsewuk-resume-cv-builder',
  'visualci',
  'voxfusion',
  'vyb',
  'webcraft-ai-builzi',
  'weft'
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

describe('bot scout 2026-12-05 rating band 3.8+', () => {
  it('adds 120 unique unrated tools and does not reuse a slug', () => {
    expect(new Set(SLUGS).size).toBe(120)
    expect(toolSeeds.filter((tool) => SLUGS.includes(tool.slug as (typeof SLUGS)[number]))).toHaveLength(120)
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
    expect(seed('actual-ai').name).toBe('Actual AI')
    expect(seed('weft').name).toBe('Weft')
    expect(seed('langtown').category).toBe('Game development')
    for (const slug of ['atelier', 'ilovegpt', 'movalune-ai', 'nuxa', 'nicescribe'] as const) {
      expect(seed(slug).longDesc, slug).toMatch(/billed annually/i)
    }
  })

  it('keeps scout categories that already exist', () => {
    const existing = new Set(toolSeeds.filter((tool) => !SLUGS.includes(tool.slug as (typeof SLUGS)[number])).map((tool) => tool.category))
    const categories: Record<(typeof SLUGS)[number], string> = {
'actual-ai': 'Coding assistant',
  'ai-object-remover': 'Images',
  'askdoozy': 'Agent builder',
  'atelier': 'Design',
  'caelario': 'Research',
  'distill-by-neuralyn': 'Development',
  'dolcenota': 'Productivity',
  'draftlikeyou': 'Writing',
  'easy-write': 'Writing',
  'elkdesk': 'Automation',
  'eqlo': 'App builder',
  'flowloop': 'Automation',
  'free-ai-image-editor': 'Images',
  'fridgefree': 'Images',
  'funding-flow': 'Productivity',
  'gaple': 'Automation',
  'generaition-headshots': 'Images',
  'gitdb': 'Development',
  'gpt-image-playground': 'Images',
  'litmus-nvr': 'AI video',
  'lookerpulse-ai': 'Automation',
  'mcpapi': 'Development',
  'mevvcrew': 'Agent builder',
  'nepvox': 'Voice',
  'nicescribe': 'Voice',
  'omnistax': 'Productivity',
  'opul': 'AI video',
  'pastepile': 'Productivity',
  'phanera': 'Design',
  'photo2vector': 'Images',
  'phototosticker-maker': 'Images',
  'pickskill': 'Research',
  'pixelup': 'Images',
  'promptjury': 'Development',
  'propello': 'App builder',
  'quizbot-ai': 'Writing',
  'resumark': 'Writing',
  'second-slice': 'Agent builder',
  'semanticos': 'SEO',
  'semchat': 'Chat assistant',
  'skymind-travel': 'Productivity',
  'tewago': 'Automation',
  'toolifyhub-tools': 'Images',
  'vocal-remover': 'Music',
  'wafflenote': 'Meetings',
  'workllm': 'Agent builder',
  'zealel': 'Chat assistant',
  'actor-studio': 'Automation',
  'ai-citation-tracker': 'SEO',
  'ai-mic-quality-checker': 'Voice',
  'ai-texture': 'Images',
  'aifetchly': 'Automation',
  'airbin': 'Chat assistant',
  'auditmatic': 'SEO',
  'aupply': 'Agent builder',
  'bigvu': 'AI video',
  'boom-design': 'Design',
  'chatmakky': 'Agent builder',
  'cliche-killer': 'Agent builder',
  'clip-vuno': 'Video editing',
  'code-carta': 'Coding assistant',
  'compilecraft-code': 'Development',
  'core-loop': 'Productivity',
  'cute-outfits-ai': 'Images',
  'dockito': 'Development',
  'dualx-ai': 'Agent builder',
  'efortis-ai': 'SEO',
  'even': 'Agent builder',
  'ferrow': 'Productivity',
  'finer-split': 'Productivity',
  'frisbi': 'Chat assistant',
  'gableplan': 'Design',
  'gozy': 'Productivity',
  'gvid': 'AI video',
  'hopleads': 'Research',
  'ilovegpt': 'Writing',
  'inclipp': 'Video editing',
  'ivory': 'Music',
  'jobclip-ai': 'Automation',
  'kove': 'Productivity',
  'kuriko': 'App builder',
  'langtown': 'Game development',
  'linkedai': 'Writing',
  'localhero-ai': 'Development',
  'lyricfast': 'AI video',
  'mai-transcribe-2-5': 'Voice',
  'megabrain': 'Development',
  'meshmind': 'Design',
  'mockuplabs': 'Design',
  'movalune-ai': 'AI video',
  'nuxa': 'Meetings',
  'openenvoy': 'Automation',
  'orbs': 'Agent builder',
  'outmcp': 'Automation',
  'pageindex': 'Development',
  'promptvise': 'Writing',
  'qodecheck': 'Coding assistant',
  'raomusic': 'Music',
  'referat': 'Meetings',
  'regentis': 'Research',
  'renewal360': 'Automation',
  'rift-ds': 'Design',
  'seo-ai-pro': 'SEO',
  'seoai': 'SEO',
  'shopify-store-ai-visibility-self-check-f': 'SEO',
  'shortlistd': 'Writing',
  'silixon': 'Design',
  'slashforms': 'Site builder',
  'sollestro': 'AI video',
  'stet': 'Writing',
  'subora': 'AI video',
  'tailwing': 'Meetings',
  'tinypivot-mcp': 'Development',
  'tinytranscript': 'Productivity',
  'tsewuk-resume-cv-builder': 'Writing',
  'visualci': 'Development',
  'voxfusion': 'Voice',
  'vyb': 'Productivity',
  'webcraft-ai-builzi': 'Site builder',
  'weft': 'Agent builder'
}
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<(typeof SLUGS)[number], { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
'actual-ai': {
    "pricingModel": "freemium",
    "priceFromUsd": 15,
    "hasFreeTier": true,
    "label": "Free tier, then $15 and up"
  },
  'ai-object-remover': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $7.90 once"
  },
  'askdoozy': {
    "pricingModel": "paid",
    "priceFromUsd": 39,
    "hasFreeTier": false,
    "label": "$39 and up"
  },
  'atelier': {
    "pricingModel": "freemium",
    "priceFromUsd": 16.58,
    "hasFreeTier": true,
    "label": "Free tier, then $16.58/mo and up, billed annually"
  },
  'caelario': {
    "pricingModel": "paid",
    "priceFromUsd": 29,
    "hasFreeTier": false,
    "label": "$29 and up"
  },
  'distill-by-neuralyn': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$249 a year"
  },
  'dolcenota': {
    "pricingModel": "freemium",
    "priceFromUsd": 7.99,
    "hasFreeTier": true,
    "label": "Free tier, then $7.99 and up"
  },
  'draftlikeyou': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'easy-write': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'elkdesk': {
    "pricingModel": "paid",
    "priceFromUsd": 9,
    "hasFreeTier": false,
    "label": "$9 and up"
  },
  'eqlo': {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19 and up"
  },
  'flowloop': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'free-ai-image-editor': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then Credits from $9.90"
  },
  'fridgefree': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'funding-flow': {
    "pricingModel": "freemium",
    "priceFromUsd": 29,
    "hasFreeTier": true,
    "label": "Free tier, then $29 and up"
  },
  'gaple': {
    "pricingModel": "freemium",
    "priceFromUsd": 12,
    "hasFreeTier": true,
    "label": "Free tier, then $12 and up"
  },
  'generaition-headshots': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Credits from $14.99"
  },
  'gitdb': {
    "pricingModel": "freemium",
    "priceFromUsd": 50,
    "hasFreeTier": true,
    "label": "Free tier, then $50 and up"
  },
  'gpt-image-playground': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then Credits from $2.00"
  },
  'litmus-nvr': {
    "pricingModel": "freemium",
    "priceFromUsd": 6.99,
    "hasFreeTier": true,
    "label": "Free tier, then $6.99 and up"
  },
  'lookerpulse-ai': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20b9799 a month"
  },
  'mcpapi': {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19 and up"
  },
  'mevvcrew': {
    "pricingModel": "freemium",
    "priceFromUsd": 5,
    "hasFreeTier": true,
    "label": "Free tier, then $5 and up"
  },
  'nepvox': {
    "pricingModel": "freemium",
    "priceFromUsd": 5,
    "hasFreeTier": true,
    "label": "Free tier, then $5 and up"
  },
  'nicescribe': {
    "pricingModel": "freemium",
    "priceFromUsd": 10,
    "hasFreeTier": true,
    "label": "Free tier, then $10/mo and up, billed annually"
  },
  'omnistax': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'opul': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "\u20ac29 a month"
  },
  'pastepile': {
    "pricingModel": "freemium",
    "priceFromUsd": 9,
    "hasFreeTier": true,
    "label": "Free tier, then $9 and up"
  },
  'phanera': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u00a325 a month"
  },
  'photo2vector': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'phototosticker-maker': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $12 once"
  },
  'pickskill': {
    "pricingModel": "freemium",
    "priceFromUsd": 32,
    "hasFreeTier": true,
    "label": "Free tier, then $32 and up"
  },
  'pixelup': {
    "pricingModel": "paid",
    "priceFromUsd": 12.99,
    "hasFreeTier": false,
    "label": "$12.99 and up"
  },
  'promptjury': {
    "pricingModel": "freemium",
    "priceFromUsd": 25,
    "hasFreeTier": true,
    "label": "Free tier, then $25 and up"
  },
  'propello': {
    "pricingModel": "freemium",
    "priceFromUsd": 5,
    "hasFreeTier": true,
    "label": "Free tier, then $5 and up"
  },
  'quizbot-ai': {
    "pricingModel": "freemium",
    "priceFromUsd": 7.5,
    "hasFreeTier": true,
    "label": "Free tier, then $7.50 and up"
  },
  'resumark': {
    "pricingModel": "paid",
    "priceFromUsd": 3.99,
    "hasFreeTier": false,
    "label": "$3.99 and up"
  },
  'second-slice': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20ac39 once"
  },
  'semanticos': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  'semchat': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'skymind-travel': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 and up"
  },
  'tewago': {
    "pricingModel": "freemium",
    "priceFromUsd": 7.99,
    "hasFreeTier": true,
    "label": "Free tier, then $7.99 and up"
  },
  'toolifyhub-tools': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'vocal-remover': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'wafflenote': {
    "pricingModel": "freemium",
    "priceFromUsd": 12,
    "hasFreeTier": true,
    "label": "Free tier, then $12 and up"
  },
  'workllm': {
    "pricingModel": "freemium",
    "priceFromUsd": 50,
    "hasFreeTier": true,
    "label": "Free tier, then $50 and up"
  },
  'zealel': {
    "pricingModel": "freemium",
    "priceFromUsd": 24.99,
    "hasFreeTier": true,
    "label": "Free tier, then $24.99 and up"
  },
  'actor-studio': {
    "pricingModel": "freemium",
    "priceFromUsd": 15,
    "hasFreeTier": true,
    "label": "Free tier, then $15 and up"
  },
  'ai-citation-tracker': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  'ai-mic-quality-checker': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'ai-texture': {
    "pricingModel": "freemium",
    "priceFromUsd": 19.9,
    "hasFreeTier": true,
    "label": "Free tier, then $19.90 and up"
  },
  'aifetchly': {
    "pricingModel": "freemium",
    "priceFromUsd": 5,
    "hasFreeTier": true,
    "label": "Free tier, then $5 and up"
  },
  'airbin': {
    "pricingModel": "freemium",
    "priceFromUsd": 6.99,
    "hasFreeTier": true,
    "label": "Free tier, then $6.99 and up"
  },
  'auditmatic': {
    "pricingModel": "freemium",
    "priceFromUsd": 5,
    "hasFreeTier": true,
    "label": "Free tier, then $5 and up"
  },
  'aupply': {
    "pricingModel": "freemium",
    "priceFromUsd": 9,
    "hasFreeTier": true,
    "label": "Free tier, then $9 and up"
  },
  'bigvu': {
    "pricingModel": "freemium",
    "priceFromUsd": 12,
    "hasFreeTier": true,
    "label": "Free tier, then $12 and up"
  },
  'boom-design': {
    "pricingModel": "freemium",
    "priceFromUsd": 7.95,
    "hasFreeTier": true,
    "label": "Free tier, then $7.95 and up"
  },
  'chatmakky': {
    "pricingModel": "paid",
    "priceFromUsd": 12,
    "hasFreeTier": false,
    "label": "$12 and up"
  },
  'cliche-killer': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'clip-vuno': {
    "pricingModel": "freemium",
    "priceFromUsd": 2,
    "hasFreeTier": true,
    "label": "Free tier, then $2 and up"
  },
  'code-carta': {
    "pricingModel": "freemium",
    "priceFromUsd": 10,
    "hasFreeTier": true,
    "label": "Free tier, then $10 and up"
  },
  'compilecraft-code': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'core-loop': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20b999 a month"
  },
  'cute-outfits-ai': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Credits from $4.99"
  },
  'dockito': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'dualx-ai': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  'efortis-ai': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "\u20ac49 a month"
  },
  'even': {
    "pricingModel": "freemium",
    "priceFromUsd": 20,
    "hasFreeTier": true,
    "label": "Free tier, then $20 and up"
  },
  'ferrow': {
    "pricingModel": "freemium",
    "priceFromUsd": 15,
    "hasFreeTier": true,
    "label": "Free tier, then $15 and up"
  },
  'finer-split': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 and up"
  },
  'frisbi': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'gableplan': {
    "pricingModel": "paid",
    "priceFromUsd": 19,
    "hasFreeTier": false,
    "label": "$19 and up"
  },
  'gozy': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'gvid': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $19.90 once"
  },
  'hopleads': {
    "pricingModel": "freemium",
    "priceFromUsd": 29,
    "hasFreeTier": true,
    "label": "Free tier, then $29 and up"
  },
  'ilovegpt': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99/mo and up, billed annually"
  },
  'inclipp': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $59 a year"
  },
  'ivory': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20ac8.99 a month"
  },
  'jobclip-ai': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $18.99 once"
  },
  'kove': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "\u20ac4.99 a month"
  },
  'kuriko': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  'langtown': {
    "pricingModel": "freemium",
    "priceFromUsd": 5,
    "hasFreeTier": true,
    "label": "Free tier, then $5 and up"
  },
  'linkedai': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then CAD 4.99 a month"
  },
  'localhero-ai': {
    "pricingModel": "freemium",
    "priceFromUsd": 29,
    "hasFreeTier": true,
    "label": "Free tier, then $29 and up"
  },
  'lyricfast': {
    "pricingModel": "freemium",
    "priceFromUsd": 12,
    "hasFreeTier": true,
    "label": "Free tier, then $12 and up"
  },
  'mai-transcribe-2-5': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  'megabrain': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier; pay as you go"
  },
  'meshmind': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then Credits from $5"
  },
  'mockuplabs': {
    "pricingModel": "freemium",
    "priceFromUsd": 7.3,
    "hasFreeTier": true,
    "label": "Free tier, then $7.30 and up"
  },
  'movalune-ai': {
    "pricingModel": "paid",
    "priceFromUsd": 8.33,
    "hasFreeTier": false,
    "label": "$8.33/mo and up, billed annually"
  },
  'nuxa': {
    "pricingModel": "paid",
    "priceFromUsd": 4,
    "hasFreeTier": false,
    "label": "$4/mo and up, billed annually"
  },
  'openenvoy': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  'orbs': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'outmcp': {
    "pricingModel": "freemium",
    "priceFromUsd": 29,
    "hasFreeTier": true,
    "label": "Free tier, then $29 and up"
  },
  'pageindex': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pay as you go"
  },
  'promptvise': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'qodecheck': {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19 and up"
  },
  'raomusic': {
    "pricingModel": "freemium",
    "priceFromUsd": 9,
    "hasFreeTier": true,
    "label": "Free tier, then $9 and up"
  },
  'referat': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$4.99 once"
  },
  'regentis': {
    "pricingModel": "freemium",
    "priceFromUsd": 99,
    "hasFreeTier": true,
    "label": "Free tier, then $99 and up"
  },
  'renewal360': {
    "pricingModel": "freemium",
    "priceFromUsd": 199,
    "hasFreeTier": true,
    "label": "Free tier, then $199 and up"
  },
  'rift-ds': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'seo-ai-pro': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "\u20b9499 a month"
  },
  'seoai': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20ac19 a month"
  },
  'shopify-store-ai-visibility-self-check-f': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $9 per deep check"
  },
  'shortlistd': {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Credits from $2.99"
  },
  'silixon': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u00a320 a month"
  },
  'slashforms': {
    "pricingModel": "freemium",
    "priceFromUsd": 20,
    "hasFreeTier": true,
    "label": "Free tier, then $20 and up"
  },
  'sollestro': {
    "pricingModel": "paid",
    "priceFromUsd": 19,
    "hasFreeTier": false,
    "label": "$19 and up"
  },
  'stet': {
    "pricingModel": "freemium",
    "priceFromUsd": 5,
    "hasFreeTier": true,
    "label": "Free tier, then $5 and up"
  },
  'subora': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $39 a year"
  },
  'tailwing': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $19.99 once"
  },
  'tinypivot-mcp': {
    "pricingModel": "freemium",
    "priceFromUsd": 12.42,
    "hasFreeTier": true,
    "label": "Free tier, then $12.42 and up"
  },
  'tinytranscript': {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 and up"
  },
  'tsewuk-resume-cv-builder': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'visualci': {
    "pricingModel": "freemium",
    "priceFromUsd": 29,
    "hasFreeTier": true,
    "label": "Free tier, then $29 and up"
  },
  'voxfusion': {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  'vyb': {
    "pricingModel": "freemium",
    "priceFromUsd": 12.99,
    "hasFreeTier": true,
    "label": "Free tier, then $12.99 and up"
  },
  'webcraft-ai-builzi': {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then \u20b9199 once"
  },
  'weft': {
    "pricingModel": "freemium",
    "priceFromUsd": 20,
    "hasFreeTier": true,
    "label": "Free tier, then $20 and up"
  }
}
    const platforms: Record<(typeof SLUGS)[number], string[]> = {
'actual-ai': ['Web'],
  'ai-object-remover': ['Web'],
  'askdoozy': ['Web'],
  'atelier': ['Web'],
  'caelario': ['Web'],
  'distill-by-neuralyn': ['Web'],
  'dolcenota': ['Web'],
  'draftlikeyou': ['Web'],
  'easy-write': ['macOS'],
  'elkdesk': ['Web'],
  'eqlo': ['Web'],
  'flowloop': [],
  'free-ai-image-editor': ['Web'],
  'fridgefree': ['Web'],
  'funding-flow': ['Web'],
  'gaple': ['Web'],
  'generaition-headshots': ['Web'],
  'gitdb': ['Web'],
  'gpt-image-playground': ['Web'],
  'litmus-nvr': ['Web'],
  'lookerpulse-ai': ['Web'],
  'mcpapi': ['Web'],
  'mevvcrew': ['Web'],
  'nepvox': ['Web'],
  'nicescribe': ['Web'],
  'omnistax': ['Web'],
  'opul': ['Web'],
  'pastepile': ['Web'],
  'phanera': ['Web'],
  'photo2vector': ['Web'],
  'phototosticker-maker': ['Web'],
  'pickskill': ['Web'],
  'pixelup': ['Web'],
  'promptjury': ['Web'],
  'propello': ['Web'],
  'quizbot-ai': ['Web'],
  'resumark': ['Web'],
  'second-slice': ['Web'],
  'semanticos': ['Web'],
  'semchat': ['Web'],
  'skymind-travel': ['Web'],
  'tewago': ['Web'],
  'toolifyhub-tools': ['Web'],
  'vocal-remover': ['Web'],
  'wafflenote': ['Web'],
  'workllm': ['Web'],
  'zealel': ['iOS', 'Android'],
  'actor-studio': ['Web'],
  'ai-citation-tracker': ['Web'],
  'ai-mic-quality-checker': ['Web'],
  'ai-texture': ['Web'],
  'aifetchly': ['Web'],
  'airbin': ['Web'],
  'auditmatic': ['Web'],
  'aupply': ['Web'],
  'bigvu': ['Web'],
  'boom-design': ['Web'],
  'chatmakky': ['Web'],
  'cliche-killer': [],
  'clip-vuno': ['Web'],
  'code-carta': ['Web'],
  'compilecraft-code': [],
  'core-loop': ['Web'],
  'cute-outfits-ai': ['Web'],
  'dockito': ['Web'],
  'dualx-ai': ['Web'],
  'efortis-ai': ['Web'],
  'even': ['Web'],
  'ferrow': ['Web'],
  'finer-split': ['Web'],
  'frisbi': ['Web'],
  'gableplan': ['Web'],
  'gozy': ['iOS', 'Android'],
  'gvid': ['Web'],
  'hopleads': ['Web'],
  'ilovegpt': ['Web'],
  'inclipp': ['Web'],
  'ivory': ['Web'],
  'jobclip-ai': ['Chrome'],
  'kove': ['Web'],
  'kuriko': ['Web'],
  'langtown': ['Web', 'Android'],
  'linkedai': ['Chrome'],
  'localhero-ai': ['Web'],
  'lyricfast': ['Web'],
  'mai-transcribe-2-5': ['Web'],
  'megabrain': ['Web'],
  'meshmind': ['Web'],
  'mockuplabs': ['Web'],
  'movalune-ai': ['Web'],
  'nuxa': ['macOS'],
  'openenvoy': ['Web'],
  'orbs': [],
  'outmcp': ['Web'],
  'pageindex': ['Web'],
  'promptvise': ['Web'],
  'qodecheck': ['Web'],
  'raomusic': ['Web'],
  'referat': ['iOS', 'Android'],
  'regentis': ['Web'],
  'renewal360': ['Web'],
  'rift-ds': ['Web'],
  'seo-ai-pro': ['Web'],
  'seoai': ['Web'],
  'shopify-store-ai-visibility-self-check-f': ['Web'],
  'shortlistd': ['Web'],
  'silixon': ['Web'],
  'slashforms': ['Web'],
  'sollestro': ['Web'],
  'stet': ['Web'],
  'subora': ['Web'],
  'tailwing': ['macOS'],
  'tinypivot-mcp': ['Web'],
  'tinytranscript': ['Web'],
  'tsewuk-resume-cv-builder': ['Web'],
  'visualci': ['Web'],
  'voxfusion': ['macOS', 'Windows'],
  'vyb': ['Web', 'iOS', 'Android', 'macOS'],
  'webcraft-ai-builzi': ['Web'],
  'weft': ['macOS', 'Windows']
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
    for (const slug of ['lookerpulse-ai', 'opul', 'phanera', 'second-slice', 'core-loop', 'efortis-ai', 'ivory', 'kove', 'linkedai', 'seo-ai-pro', 'seoai', 'silixon', 'webcraft-ai-builzi'] as const) {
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
    const scoutBlock = catalog.slice(catalog.indexOf('Bot scout 2026-12-05'))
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
