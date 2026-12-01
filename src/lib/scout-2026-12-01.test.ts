import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'

const SCOUT = '2026-12-01'
const SLUGS = [
  "one",
  "retirementneuron",
  "fortyfivelab",
  "tohd",
  "recpix",
  "watari",
  "xalgorix-cloud",
  "cachesurgeon",
  "gen-new",
  "localinbox",
  "kcap",
  "wrap",
  "hiresome",
  "orthogonal",
  "opsfloor",
  "visicite",
  "recastpro",
  "clearmyclip",
  "papaya",
  "jinko",
  "besydr",
  "adlab-ai",
  "prep-me",
  "pagecrit",
  "voozai",
  "echonic",
  "inkhammy",
  "vantera",
  "upgig",
  "sujin-ai",
  "fliq",
  "baanzon-chat",
  "code-slowmo",
  "nevermind",
  "aul-polis",
  "hyperorbs",
  "promptblox",
  "pivot-your-career",
  "colix",
  "open-stanley",
  "a-few-paws",
  "minotauris",
  "wysebee",
  "the-alpha-secrets",
  "falcon-tms",
  "orchestra",
  "quickvoc",
  "tably",
  "dripraven",
  "quinsql",
  "silvr",
  "augnix-ai",
  "stationz-free-ai-radio-dj-for-youtube-mu",
  "dney",
  "glossbeam",
  "magi-ai-video-generator",
  "ai-fanfic",
  "obvious",
  "rod-os",
  "talk2post",
  "hasmord",
  "conviction",
  "promptfix",
  "agi-one-realtime-playground",
  "strong-ai-prompts",
  "healthsutra",
  "ai-brain",
  "el-analyzer",
  "emote-studio",
  "churchtranslation-com-au",
  "crowela",
  "cleartape",
  "echobloom-foundation",
  "spoken-reviews",
  "solvr",
  "bg-be-gone",
  "agent-layover",
  "inba",
  "audiont",
  "qittari",
  "mentionbuddy",
  "ai-cool-talks",
  "opencheap",
  "santa-hat-pet-ai",
  "kipt",
  "derrick-cpp",
  "returnmd",
  "gander",
  "agent-eval-loop",
  "mira-skill",
  "verifai",
  "greeftforu",
  "hotbutton",
  "journeybuddy-ai",
  "douxia-app",
  "llpro",
  "instly-quote",
  "dauphinia",
  "builderpro-ai",
  "imzala-net",
  "longmemory",
  "brokerai",
  "pantheon"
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

describe('bot scout 2026-12-01', () => {
  it('adds 103 unique unrated tools and does not reuse a slug', () => {
    expect(new Set(SLUGS).size).toBe(103)
    expect(toolSeeds.filter((tool) => SLUGS.includes(tool.slug as (typeof SLUGS)[number]))).toHaveLength(103)
    expect(new Set(toolSeeds.map((tool) => tool.slug)).size).toBe(toolSeeds.length)
    expect(toolSeeds).toHaveLength(1733)
    expect(toolSeeds.filter((tool) => !tool.unlisted)).toHaveLength(1729)
    expect(toolSeeds.filter((tool) => tool.unlisted)).toHaveLength(4)
    expect(unratedSlugs).toHaveLength(1621)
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
      if (slug === 'gen-new') {
        expect(tool.allowedHosts, slug).toEqual(['gen.new', 'gen.new/r/C3XulvleKgt0'])
        expect(tool.affiliate.affiliateUrl, slug).toBe('https://gen.new/r/C3XulvleKgt0')
      } else {
        expect(tool.allowedHosts, slug).toEqual([new URL(tool.url).hostname])
        expect(tool.affiliate.affiliateUrl, slug).toBeUndefined()
      }
      expect(unratedSlugs, slug).toContain(slug)
      const copy = tool.shortDesc + ' ' + tool.longDesc
      expect(copy, slug).not.toMatch(/the scout found|catalog URL|sourced from|query string|hand-off|handoff/i)
    }
    expect(seed('one').name).toBe('One')
    expect(seed('pantheon').name).toBe('Pantheon')
    expect(seed('promptblox').category).toBe('Game development')
    for (const slug of ["hiresome", "pagecrit", "magi-ai-video-generator"] as const) {
      expect(seed(slug).longDesc, slug).toMatch(/billed annually/i)
    }
  })

  it('keeps scout categories that already exist', () => {
    const existing = new Set(toolSeeds.filter((tool) => !SLUGS.includes(tool.slug as (typeof SLUGS)[number])).map((tool) => tool.category))
    const categories: Record<(typeof SLUGS)[number], string> = {
  "one": "Agent builder",
  "retirementneuron": "Productivity",
  "fortyfivelab": "AI video",
  "tohd": "AI video",
  "recpix": "AI video",
  "watari": "Coding assistant",
  "xalgorix-cloud": "Development",
  "cachesurgeon": "Development",
  "gen-new": "AI video",
  "localinbox": "Productivity",
  "kcap": "Development",
  "wrap": "Development",
  "hiresome": "Productivity",
  "orthogonal": "Development",
  "opsfloor": "Agent builder",
  "visicite": "SEO",
  "recastpro": "AI video",
  "clearmyclip": "Video editing",
  "papaya": "Agent builder",
  "jinko": "Agent builder",
  "besydr": "Coding assistant",
  "adlab-ai": "Automation",
  "prep-me": "Productivity",
  "pagecrit": "Design",
  "voozai": "Voice",
  "echonic": "Voice",
  "inkhammy": "Writing",
  "vantera": "Automation",
  "upgig": "Automation",
  "sujin-ai": "Development",
  "fliq": "AI video",
  "baanzon-chat": "Chat assistant",
  "code-slowmo": "Coding assistant",
  "nevermind": "Productivity",
  "aul-polis": "Design",
  "hyperorbs": "Agent builder",
  "promptblox": "Game development",
  "pivot-your-career": "Writing",
  "colix": "Chat assistant",
  "open-stanley": "Writing",
  "a-few-paws": "Images",
  "minotauris": "Agent builder",
  "wysebee": "Automation",
  "the-alpha-secrets": "Research",
  "falcon-tms": "Development",
  "orchestra": "Productivity",
  "quickvoc": "Automation",
  "tably": "Productivity",
  "dripraven": "Automation",
  "quinsql": "Development",
  "silvr": "Chat assistant",
  "augnix-ai": "Automation",
  "stationz-free-ai-radio-dj-for-youtube-mu": "Music",
  "dney": "Productivity",
  "glossbeam": "Productivity",
  "magi-ai-video-generator": "AI video",
  "ai-fanfic": "Writing",
  "obvious": "App builder",
  "rod-os": "Chat assistant",
  "talk2post": "Writing",
  "hasmord": "Automation",
  "conviction": "Automation",
  "promptfix": "Writing",
  "agi-one-realtime-playground": "Voice",
  "strong-ai-prompts": "Writing",
  "healthsutra": "Research",
  "ai-brain": "Agent builder",
  "el-analyzer": "Research",
  "emote-studio": "Images",
  "churchtranslation-com-au": "Voice",
  "crowela": "Chat assistant",
  "cleartape": "Research",
  "echobloom-foundation": "Design",
  "spoken-reviews": "Voice",
  "solvr": "Coding assistant",
  "bg-be-gone": "Images",
  "agent-layover": "Agent builder",
  "inba": "Chat assistant",
  "audiont": "Voice",
  "qittari": "Automation",
  "mentionbuddy": "Research",
  "ai-cool-talks": "Chat assistant",
  "opencheap": "Development",
  "santa-hat-pet-ai": "Images",
  "kipt": "Productivity",
  "derrick-cpp": "Coding assistant",
  "returnmd": "Development",
  "gander": "Voice",
  "agent-eval-loop": "Development",
  "mira-skill": "AI video",
  "verifai": "Research",
  "greeftforu": "AI video",
  "hotbutton": "Writing",
  "journeybuddy-ai": "Productivity",
  "douxia-app": "Research",
  "llpro": "Agent builder",
  "instly-quote": "Automation",
  "dauphinia": "Site builder",
  "builderpro-ai": "Site builder",
  "imzala-net": "Research",
  "longmemory": "Agent builder",
  "brokerai": "Automation",
  "pantheon": "Agent builder"
}
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<(typeof SLUGS)[number], { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
  "one": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $20 per million"
  },
  "retirementneuron": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "fortyfivelab": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "tohd": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then Credits from $5.99"
  },
  "recpix": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $49 once"
  },
  "watari": {
    "pricingModel": "freemium",
    "priceFromUsd": 150,
    "hasFreeTier": true,
    "label": "Free tier, then $150 and up"
  },
  "xalgorix-cloud": {
    "pricingModel": "freemium",
    "priceFromUsd": 49,
    "hasFreeTier": true,
    "label": "Free tier, then $49 and up"
  },
  "cachesurgeon": {
    "pricingModel": "freemium",
    "priceFromUsd": 49,
    "hasFreeTier": true,
    "label": "Free tier, then $49 and up"
  },
  "gen-new": {
    "pricingModel": "freemium",
    "priceFromUsd": 6,
    "hasFreeTier": true,
    "label": "Free tier, then $6 and up"
  },
  "localinbox": {
    "pricingModel": "paid",
    "priceFromUsd": 5.99,
    "hasFreeTier": false,
    "label": "$5.99 and up"
  },
  "kcap": {
    "pricingModel": "freemium",
    "priceFromUsd": 30,
    "hasFreeTier": true,
    "label": "Free tier, then $30 and up"
  },
  "wrap": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $99 once"
  },
  "hiresome": {
    "pricingModel": "paid",
    "priceFromUsd": 6.15,
    "hasFreeTier": false,
    "label": "$6.15/mo and up, billed annually"
  },
  "orthogonal": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "From $0.001 per call"
  },
  "opsfloor": {
    "pricingModel": "paid",
    "priceFromUsd": 29,
    "hasFreeTier": false,
    "label": "$29 and up"
  },
  "visicite": {
    "pricingModel": "paid",
    "priceFromUsd": 9,
    "hasFreeTier": false,
    "label": "$9 and up"
  },
  "recastpro": {
    "pricingModel": "paid",
    "priceFromUsd": 29,
    "hasFreeTier": false,
    "label": "$29 and up"
  },
  "clearmyclip": {
    "pricingModel": "paid",
    "priceFromUsd": 14.99,
    "hasFreeTier": false,
    "label": "$14.99 and up"
  },
  "papaya": {
    "pricingModel": "freemium",
    "priceFromUsd": 500,
    "hasFreeTier": true,
    "label": "Free tier, then $500 and up"
  },
  "jinko": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier; pay as you go"
  },
  "besydr": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $120 once"
  },
  "adlab-ai": {
    "pricingModel": "freemium",
    "priceFromUsd": 69,
    "hasFreeTier": true,
    "label": "Free tier, then $69 and up"
  },
  "prep-me": {
    "pricingModel": "freemium",
    "priceFromUsd": 50,
    "hasFreeTier": true,
    "label": "Free tier, then $50 and up"
  },
  "pagecrit": {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19/mo and up, billed annually"
  },
  "voozai": {
    "pricingModel": "paid",
    "priceFromUsd": 297,
    "hasFreeTier": false,
    "label": "$297 and up"
  },
  "echonic": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "฿900 a month"
  },
  "inkhammy": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $6.99 a week"
  },
  "vantera": {
    "pricingModel": "freemium",
    "priceFromUsd": 79,
    "hasFreeTier": true,
    "label": "Free tier, then $79 and up"
  },
  "upgig": {
    "pricingModel": "paid",
    "priceFromUsd": 97,
    "hasFreeTier": false,
    "label": "$97 and up"
  },
  "sujin-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$0.90 per million"
  },
  "fliq": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pay as you go"
  },
  "baanzon-chat": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then ₹999 a month"
  },
  "code-slowmo": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "nevermind": {
    "pricingModel": "freemium",
    "priceFromUsd": 8,
    "hasFreeTier": true,
    "label": "Free tier, then $8 and up"
  },
  "aul-polis": {
    "pricingModel": "freemium",
    "priceFromUsd": 12,
    "hasFreeTier": true,
    "label": "Free tier, then $12 and up"
  },
  "hyperorbs": {
    "pricingModel": "freemium",
    "priceFromUsd": 20,
    "hasFreeTier": true,
    "label": "Free tier, then $20 and up"
  },
  "promptblox": {
    "pricingModel": "freemium",
    "priceFromUsd": 21.99,
    "hasFreeTier": true,
    "label": "Free tier, then $21.99 and up"
  },
  "pivot-your-career": {
    "pricingModel": "freemium",
    "priceFromUsd": 9.99,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 and up"
  },
  "colix": {
    "pricingModel": "freemium",
    "priceFromUsd": 19.99,
    "hasFreeTier": true,
    "label": "Free tier, then $19.99 and up"
  },
  "open-stanley": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "a-few-paws": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $19 once"
  },
  "minotauris": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "wysebee": {
    "pricingModel": "freemium",
    "priceFromUsd": 4.99,
    "hasFreeTier": true,
    "label": "Free tier, then $4.99 and up"
  },
  "the-alpha-secrets": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "PKR 3,499 a month"
  },
  "falcon-tms": {
    "pricingModel": "paid",
    "priceFromUsd": 15.99,
    "hasFreeTier": false,
    "label": "$15.99 and up"
  },
  "orchestra": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "quickvoc": {
    "pricingModel": "paid",
    "priceFromUsd": 149,
    "hasFreeTier": false,
    "label": "$149 and up"
  },
  "tably": {
    "pricingModel": "paid",
    "priceFromUsd": 9,
    "hasFreeTier": false,
    "label": "$9 and up"
  },
  "dripraven": {
    "pricingModel": "paid",
    "priceFromUsd": 49,
    "hasFreeTier": false,
    "label": "$49 and up"
  },
  "quinsql": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "silvr": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then €12 every 4 weeks"
  },
  "augnix-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "₹7,000 a month"
  },
  "stationz-free-ai-radio-dj-for-youtube-mu": {
    "pricingModel": "freemium",
    "priceFromUsd": 4.99,
    "hasFreeTier": true,
    "label": "Free tier, then $4.99 and up"
  },
  "dney": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "glossbeam": {
    "pricingModel": "freemium",
    "priceFromUsd": 4.99,
    "hasFreeTier": true,
    "label": "Free tier, then $4.99 and up"
  },
  "magi-ai-video-generator": {
    "pricingModel": "paid",
    "priceFromUsd": 9.9,
    "hasFreeTier": false,
    "label": "$9.90/mo and up, billed annually"
  },
  "ai-fanfic": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $70 a year"
  },
  "obvious": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "rod-os": {
    "pricingModel": "freemium",
    "priceFromUsd": 99,
    "hasFreeTier": true,
    "label": "Free tier, then $99 and up"
  },
  "talk2post": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then €2.49 a month"
  },
  "hasmord": {
    "pricingModel": "freemium",
    "priceFromUsd": 149,
    "hasFreeTier": true,
    "label": "Free tier, then $149 and up"
  },
  "conviction": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "promptfix": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "agi-one-realtime-playground": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "strong-ai-prompts": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $79 once"
  },
  "healthsutra": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "ai-brain": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "el-analyzer": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "emote-studio": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then Credits from $5.99"
  },
  "churchtranslation-com-au": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "A$90 a month"
  },
  "crowela": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then pay per use"
  },
  "cleartape": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "echobloom-foundation": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "spoken-reviews": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "solvr": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "bg-be-gone": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "agent-layover": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$10 per tile a year"
  },
  "inba": {
    "pricingModel": "freemium",
    "priceFromUsd": 8.75,
    "hasFreeTier": true,
    "label": "Free tier, then $8.75 and up"
  },
  "audiont": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "qittari": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "mentionbuddy": {
    "pricingModel": "paid",
    "priceFromUsd": 49,
    "hasFreeTier": false,
    "label": "$49 and up"
  },
  "ai-cool-talks": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "opencheap": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pay per use"
  },
  "santa-hat-pet-ai": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $9.99 once"
  },
  "kipt": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "derrick-cpp": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "returnmd": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "gander": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "agent-eval-loop": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "mira-skill": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "verifai": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "greeftforu": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "hotbutton": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "journeybuddy-ai": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "douxia-app": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "llpro": {
    "pricingModel": "paid",
    "priceFromUsd": 5000,
    "hasFreeTier": false,
    "label": "$5,000 and up"
  },
  "instly-quote": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "dauphinia": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "builderpro-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "₹15,000 once"
  },
  "imzala-net": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "longmemory": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "brokerai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "pantheon": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  }
}
    const platforms: Record<(typeof SLUGS)[number], string[]> = {
  "one": ["Web"],
  "retirementneuron": ["Web"],
  "fortyfivelab": ["Web"],
  "tohd": ["Web"],
  "recpix": ["macOS"],
  "watari": ["Web"],
  "xalgorix-cloud": ["Web"],
  "cachesurgeon": ["Web"],
  "gen-new": ["Web"],
  "localinbox": ["macOS"],
  "kcap": ["Web"],
  "wrap": ["macOS"],
  "hiresome": ["Web"],
  "orthogonal": ["Web"],
  "opsfloor": ["Web"],
  "visicite": ["Web"],
  "recastpro": ["Web"],
  "clearmyclip": ["Web"],
  "papaya": ["Web"],
  "jinko": ["Web"],
  "besydr": ["Web"],
  "adlab-ai": ["Web"],
  "prep-me": ["Web"],
  "pagecrit": ["Web"],
  "voozai": ["Web"],
  "echonic": ["Web"],
  "inkhammy": ["Web"],
  "vantera": ["Web"],
  "upgig": ["Web"],
  "sujin-ai": ["Web"],
  "fliq": ["Web"],
  "baanzon-chat": ["Web"],
  "code-slowmo": [],
  "nevermind": ["macOS", "Windows"],
  "aul-polis": ["Web"],
  "hyperorbs": ["Web"],
  "promptblox": ["Web"],
  "pivot-your-career": ["iOS"],
  "colix": ["Web"],
  "open-stanley": [],
  "a-few-paws": ["Web"],
  "minotauris": ["macOS", "Windows"],
  "wysebee": ["Web"],
  "the-alpha-secrets": ["Web"],
  "falcon-tms": ["Web"],
  "orchestra": ["Web"],
  "quickvoc": ["Web"],
  "tably": ["Web"],
  "dripraven": ["Web"],
  "quinsql": [],
  "silvr": ["Web"],
  "augnix-ai": ["Web"],
  "stationz-free-ai-radio-dj-for-youtube-mu": ["Chrome"],
  "dney": ["Web"],
  "glossbeam": ["macOS"],
  "magi-ai-video-generator": ["Web"],
  "ai-fanfic": ["Web"],
  "obvious": ["Web"],
  "rod-os": ["Web"],
  "talk2post": ["Web"],
  "hasmord": ["Web"],
  "conviction": ["Web"],
  "promptfix": ["Web"],
  "agi-one-realtime-playground": ["Web"],
  "strong-ai-prompts": ["Web"],
  "healthsutra": ["Web"],
  "ai-brain": ["Web"],
  "el-analyzer": ["Web"],
  "emote-studio": ["Web"],
  "churchtranslation-com-au": ["Web"],
  "crowela": ["Web"],
  "cleartape": ["Web"],
  "echobloom-foundation": ["Web"],
  "spoken-reviews": ["Web"],
  "solvr": ["Web"],
  "bg-be-gone": [],
  "agent-layover": ["Web"],
  "inba": ["Web"],
  "audiont": ["Web"],
  "qittari": ["Web"],
  "mentionbuddy": ["Web"],
  "ai-cool-talks": ["Web"],
  "opencheap": ["Web"],
  "santa-hat-pet-ai": ["Web"],
  "kipt": ["Web"],
  "derrick-cpp": ["Web"],
  "returnmd": ["Web"],
  "gander": ["Web"],
  "agent-eval-loop": [],
  "mira-skill": ["Web"],
  "verifai": ["Web"],
  "greeftforu": ["Web"],
  "hotbutton": ["Web"],
  "journeybuddy-ai": ["Web"],
  "douxia-app": [],
  "llpro": ["Web"],
  "instly-quote": ["Web"],
  "dauphinia": ["Web"],
  "builderpro-ai": ["Web"],
  "imzala-net": ["Web"],
  "longmemory": [],
  "brokerai": ["Web"],
  "pantheon": []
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
    for (const slug of ["echonic", "baanzon-chat", "the-alpha-secrets", "silvr", "augnix-ai", "talk2post", "opencheap", "builderpro-ai"] as const) {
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

  it('leaves the unwired new tools on the empty affiliate and adds Gen.new to the approved set', () => {
    const wired = ['gen-new'] as const
    expect(APPROVED_ACTIVE_AFFILIATES).toEqual(['elevenlabs', 'synthesia', 'descript', 'murf', 'papermark', 'docsalot', 'sendr', 'julius-ai', 'context-dev', 'videco', 'getimg', 'rankfender', 'polylane', 'snapdub', 'authoric-ai', 'deed-page', 'nexscope', 'clipflux', 'aisma', 'gen-new', 'burncaps', 'joonoo-art', 'perfos'])
    expect(APPROVED_ACTIVE_AFFILIATES).toHaveLength(23)
    expect(PREPARED_AFFILIATE_SLUGS).toEqual(['elevenlabs', 'synthesia', 'descript', 'murf', 'papermark', 'docsalot', 'sendr', 'julius-ai', 'context-dev', 'videco', 'getimg', 'rankfender', 'polylane', 'snapdub', 'authoric-ai', 'deed-page', 'nexscope', 'clipflux', 'aisma', 'gen-new', 'burncaps', 'joonoo-art', 'perfos', 'writesonic', 'lovable'])
    for (const slug of SLUGS) {
      if ((wired as readonly string[]).includes(slug)) continue
      expect(APPROVED_ACTIVE_AFFILIATES, slug).not.toContain(slug)
      expect(PREPARED_AFFILIATE_SLUGS as readonly string[], slug).not.toContain(slug)
      expect(seed(slug).affiliate, slug).toEqual(NONE)
      expect(servesAffiliateLink(slug, null, seed(slug).affiliate.status), slug).toBe(false)
    }
    expect(seed('gen-new').affiliate).toEqual({
      hasProgram: true,
      network: null,
      sourceUrl: null,
      status: 'active',
      commissionNote: '40% of the first 2 months.',
      affiliateUrl: 'https://gen.new/r/C3XulvleKgt0',
    })
    expect(seed('gen-new').allowedHosts).toEqual(['gen.new', 'gen.new/r/C3XulvleKgt0'])
    expect(servesAffiliateLink('gen-new', 'https://gen.new/r/C3XulvleKgt0', 'active')).toBe(true)
    expect(servesAffiliateLink('gen-new', 'https://gen.new/r/C3XulvleKgt0', 'inactive')).toBe(false)
    expect(servesAffiliateLink('gen-new', 'https://gen.new/', 'active')).toBe(false)
    const catalog = readFileSync(new URL('../data/catalog.ts', import.meta.url), 'utf8')
    const scoutBlock = catalog.slice(catalog.indexOf('Bot scout 2026-12-01'))
    const cuts = [
      ["// affiliate: approved and seeded active. Tracking URL https://gen.new/r/C3XulvleKgt0", "slug: 'localinbox'"],
    ] as const
    let withoutWired = scoutBlock
    for (const [startMark, endSlug] of cuts) {
      const start = withoutWired.indexOf(startMark)
      const end = withoutWired.indexOf(endSlug)
      expect(start, startMark).toBeGreaterThan(-1)
      expect(end, endSlug).toBeGreaterThan(start)
      withoutWired = withoutWired.slice(0, start) + withoutWired.slice(end)
    }
    expect(withoutWired).not.toContain('affiliateUrl')
    expect(withoutWired).not.toContain('camp_id')
    expect(withoutWired).not.toContain('rel="sponsored"')
    expect(withoutWired).not.toMatch(/status: 'active'/)
    expect(withoutWired).not.toMatch(/\?ref=|\?via=|utm_/)
    expect(scoutBlock).toContain('https://gen.new/r/C3XulvleKgt0')
    expect(scoutBlock).not.toContain('BLACKFRIDAY')
    expect(scoutBlock).toContain('SCOUTED_2026_12_01')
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
