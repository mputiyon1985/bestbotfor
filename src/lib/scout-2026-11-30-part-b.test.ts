import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { unratedSlugs } from '@/data/scores-v23.seed'
import { APPROVED_ACTIVE_AFFILIATES, PREPARED_AFFILIATE_SLUGS } from './affiliate-admin'
import { priceLabel } from './format'
import { resolveGoRedirect, resolveHeadGoRedirect, servesAffiliateLink } from './go-redirect'

const SCOUT = '2026-11-30'
const SLUGS = [
  "thea",
  "velohire-ai",
  "webese",
  "woomool",
  "writeninja",
  "3way-social",
  "acctbot",
  "agent-flock",
  "ai-video-expander",
  "apply-ready",
  "ar-workflow",
  "arbitrica",
  "audivise-ai-voice-to-text",
  "bannerswipe",
  "bobble",
  "brelato",
  "calladhere",
  "chartsense-ai",
  "clawdtime",
  "cullman",
  "dingdo",
  "ecomeye",
  "exact-3d-video",
  "fleo",
  "free-ai-recipe-generator",
  "frwrd-to",
  "graine-qui-pousse",
  "growpython",
  "hala-ai",
  "ide-tea-idetea",
  "issen",
  "k-stra",
  "kodare",
  "kwave",
  "l-eco-di-turing",
  "linger",
  "loop-social",
  "midswap",
  "mingent",
  "mtg-agents",
  "nedzo",
  "offthread",
  "othor-ai",
  "ottimo-ai",
  "overdrive",
  "pan-ai",
  "perfos",
  "play-policy-checker",
  "ploid",
  "portfolio-times",
  "prates",
  "proofable",
  "proxtart",
  "pyxa-ai",
  "qa-tech",
  "rankthesearch",
  "reeval-a",
  "replyraven",
  "rokan",
  "savedring",
  "slay",
  "soreqen",
  "sriti",
  "statefold",
  "steerify",
  "stickery-ai",
  "subgrow",
  "superserve",
  "surgeshorts",
  "talira",
  "tanwen-ai",
  "taskless",
  "tilen",
  "vaiyah",
  "viaastro",
  "viktor-code",
  "visionflick",
  "warmy",
  "watch-reader",
  "clipflux",
  "clothesmorph",
  "deskfit",
  "flow-ai-studio",
  "hey-holly",
  "orpheus",
  "statyx",
  "adanotch",
  "adsgroom",
  "aisma",
  "alineo",
  "answeredchat",
  "apollox",
  "audjust-ai-creative-workspace",
  "backdoor",
  "bookybara",
  "byname",
  "cadyam",
  "car-roast",
  "chameleon-icons",
  "character-jam",
  "chess-journal",
  "cinemation",
  "contrl",
  "copilot-trips",
  "deskfleet",
  "district-assurance",
  "dunoya",
  "dx-code",
  "forge-sec",
  "freshstore",
  "genkite-ai-ad-generator",
  "get1pct",
  "gistbox",
  "gistsmith",
  "gpyou",
  "heydot",
  "hitsi",
  "hrthroo",
  "iboomto-ai",
  "interview-cop",
  "koed",
  "mangapage",
  "manovella",
  "mcpfolio",
  "microfeed",
  "mindyone",
  "multivoice",
  "namova",
  "not24get",
  "ohmymv",
  "oide",
  "oozh-x-riff",
  "open-deal-kit",
  "openeight",
  "orbyte-labs",
  "origintracer",
  "outshot",
  "parallel-ai",
  "penelope",
  "pipod",
  "pitchlight",
  "pushary",
  "receit",
  "rendergrid",
  "runtimo",
  "setgo",
  "soreqen-platform",
  "symbiocit",
  "tavern-scribe",
  "teachme-business-english",
  "tellfold",
  "trieste",
  "trovebrief",
  "truce",
  "ulika",
  "vibecode-surf",
  "vidoveli",
  "webbrain",
  "wrenchlane",
  "xuanseal",
  "almma-s-pii-guard",
  "beardstyles-formen",
  "botric",
  "brim-js",
  "cc-harness-studio",
  "chromeping",
  "deskhall",
  "draftmux",
  "fere-ai",
  "fleetlayer",
  "flourish",
  "growfyt",
  "hilbase",
  "lanepost",
  "linkedin-post-composer",
  "lopaw",
  "mellow-ai",
  "memora",
  "memory-fit",
  "mindpal-mcp",
  "moonbooth",
  "playlingo",
  "plexis",
  "quetzal",
  "remio",
  "replume",
  "retainiq",
  "rowtidy",
  "tag",
  "trophy",
  "adctrl",
  "aegisdatastra",
  "agent-starter",
  "agora-ai-developer-toolkit",
  "animama",
  "animateme-ai",
  "animg",
  "avva",
  "bel",
  "beluga",
  "booksfly",
  "compunity",
  "confetto",
  "contextslicer",
  "continual-arc",
  "dearbuddy",
  "dekho",
  "echo",
  "ecomup-ai",
  "frank",
  "hashfor",
  "heycube",
  "hireme",
  "hooop",
  "inyourdreams",
  "ladybird-agentic",
  "learnxops-debug-coach",
  "legal-touch-ai",
  "magi-2",
  "melodious",
  "mesakem",
  "mime",
  "moat-daily",
  "nachuan",
  "neui",
  "non-ai-hacker-news",
  "oculon",
  "otobiz",
  "payagent",
  "pippin",
  "pontia",
  "runbook-ai",
  "saetta",
  "scaloom",
  "seahelm",
  "sidedoor",
  "slashobserve",
  "snag",
  "soldek",
  "squadmind",
  "stairtop",
  "superfluid",
  "superscore-ai-content-factory",
  "synapser",
  "tendergenie",
  "travcozy",
  "tutorials-kit",
  "voicehook",
  "weardemo",
  "weekmate-ai-notetaker",
  "well-ai",
  "wideband",
  "lara-enterprise",
  "airbot",
  "botza",
  "graypass",
  "linguashield",
  "slash-anywhere"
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

describe('bot scout 2026-11-30 part B', () => {
  it('adds 258 unique unrated tools and does not reuse a slug', () => {
    expect(new Set(SLUGS).size).toBe(258)
    expect(toolSeeds.filter((tool) => SLUGS.includes(tool.slug as (typeof SLUGS)[number]))).toHaveLength(258)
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
      const wired = {
        clipflux: { affiliateUrl: 'https://clipflux.ai/r/mark', allowedHosts: ['clipflux.ai', 'clipflux.ai/r/mark'] },
        aisma: { affiliateUrl: 'https://www.aisma.ai/p?via=mark-a3a5bf', allowedHosts: ['aisma.ai', 'www.aisma.ai/p?via=mark-a3a5bf'] },
        perfos: { affiliateUrl: 'https://perfos.pl/en/start?src=bestbotfor', allowedHosts: ['perfos.pl', 'perfos.pl/en/start?src=bestbotfor'] },
      } as const
      expect(tool.url.includes('?'), slug).toBe(false)
      if (slug in wired) {
        const expected = wired[slug as keyof typeof wired]
        expect(tool.allowedHosts, slug).toEqual(expected.allowedHosts)
        expect(tool.affiliate.affiliateUrl, slug).toBe(expected.affiliateUrl)
      } else {
        expect(tool.allowedHosts, slug).toEqual([new URL(tool.url).hostname])
        expect(tool.affiliate.affiliateUrl, slug).toBeUndefined()
      }
      expect(unratedSlugs, slug).toContain(slug)
      const copy = tool.shortDesc + ' ' + tool.longDesc
      expect(copy, slug).not.toMatch(/the scout found|catalog URL|sourced from|query string|hand-off|handoff/i)
    }
    expect(seed('thea').name).toBe('Thea')
    expect(seed('slash-anywhere').name).toBe('Slash Anywhere')
    expect(seed('magi-2').url).toBe('https://sand.ai/blog/magi-2')
    expect(seed('flourish').url).toBe('https://flourish.onelink.me/ERI6/product_hunt')
    expect(seed('car-roast').category).toBe('Chat assistant')
    expect(seed('chess-journal').category).toBe('Productivity')
    expect(seed('tavern-scribe').category).toBe('Writing')
    expect(seed('dearbuddy').category).toBe('Chat assistant')
    expect(seed('squadmind').category).toBe('Chat assistant')
    for (const slug of ["woomool","writeninja","hala-ai","flow-ai-studio","quetzal","stairtop"] as const) {
      expect(seed(slug).longDesc, slug).toMatch(/billed annually/i)
    }
  })

  it('keeps scout categories that already exist', () => {
    const existing = new Set(toolSeeds.filter((tool) => !SLUGS.includes(tool.slug as (typeof SLUGS)[number])).map((tool) => tool.category))
    const categories: Record<(typeof SLUGS)[number], string> = {
  "thea": "Productivity",
  "velohire-ai": "Productivity",
  "webese": "Site builder",
  "woomool": "Productivity",
  "writeninja": "Writing",
  "3way-social": "SEO",
  "acctbot": "Automation",
  "agent-flock": "Coding assistant",
  "ai-video-expander": "AI video",
  "apply-ready": "Writing",
  "ar-workflow": "Automation",
  "arbitrica": "Automation",
  "audivise-ai-voice-to-text": "Voice",
  "bannerswipe": "Design",
  "bobble": "Design",
  "brelato": "Productivity",
  "calladhere": "Automation",
  "chartsense-ai": "Research",
  "clawdtime": "Agent builder",
  "cullman": "Voice",
  "dingdo": "Automation",
  "ecomeye": "Automation",
  "exact-3d-video": "AI video",
  "fleo": "SEO",
  "free-ai-recipe-generator": "Productivity",
  "frwrd-to": "Site builder",
  "graine-qui-pousse": "Automation",
  "growpython": "Automation",
  "hala-ai": "Voice",
  "ide-tea-idetea": "Development",
  "issen": "Voice",
  "k-stra": "Research",
  "kodare": "Development",
  "kwave": "Automation",
  "l-eco-di-turing": "Research",
  "linger": "Chat assistant",
  "loop-social": "Automation",
  "midswap": "Research",
  "mingent": "Agent builder",
  "mtg-agents": "Chat assistant",
  "nedzo": "Voice",
  "offthread": "Chat assistant",
  "othor-ai": "Research",
  "ottimo-ai": "Research",
  "overdrive": "Development",
  "pan-ai": "Voice",
  "perfos": "Automation",
  "play-policy-checker": "Development",
  "ploid": "Research",
  "portfolio-times": "Research",
  "prates": "Writing",
  "proofable": "Agent builder",
  "proxtart": "Agent builder",
  "pyxa-ai": "Agent builder",
  "qa-tech": "Development",
  "rankthesearch": "SEO",
  "reeval-a": "Automation",
  "replyraven": "Automation",
  "rokan": "Development",
  "savedring": "Voice",
  "slay": "Images",
  "soreqen": "Chat assistant",
  "sriti": "Development",
  "statefold": "Development",
  "steerify": "Coding assistant",
  "stickery-ai": "Images",
  "subgrow": "Automation",
  "superserve": "Agent builder",
  "surgeshorts": "Video editing",
  "talira": "Agent builder",
  "tanwen-ai": "SEO",
  "taskless": "Development",
  "tilen": "Agent builder",
  "vaiyah": "Images",
  "viaastro": "Chat assistant",
  "viktor-code": "Coding assistant",
  "visionflick": "AI video",
  "warmy": "Automation",
  "watch-reader": "Voice",
  "clipflux": "AI video",
  "clothesmorph": "Images",
  "deskfit": "Productivity",
  "flow-ai-studio": "AI video",
  "hey-holly": "Voice",
  "orpheus": "Productivity",
  "statyx": "Research",
  "adanotch": "Productivity",
  "adsgroom": "Automation",
  "aisma": "Video editing",
  "alineo": "Agent builder",
  "answeredchat": "Chat assistant",
  "apollox": "Productivity",
  "audjust-ai-creative-workspace": "Music",
  "backdoor": "Automation",
  "bookybara": "Writing",
  "byname": "SEO",
  "cadyam": "Design",
  "car-roast": "Chat assistant",
  "chameleon-icons": "Design",
  "character-jam": "Chat assistant",
  "chess-journal": "Productivity",
  "cinemation": "AI video",
  "contrl": "Writing",
  "copilot-trips": "Automation",
  "deskfleet": "Development",
  "district-assurance": "Voice",
  "dunoya": "Automation",
  "dx-code": "Development",
  "forge-sec": "Development",
  "freshstore": "Site builder",
  "genkite-ai-ad-generator": "AI video",
  "get1pct": "SEO",
  "gistbox": "Productivity",
  "gistsmith": "Meetings",
  "gpyou": "Development",
  "heydot": "Voice",
  "hitsi": "Video editing",
  "hrthroo": "Automation",
  "iboomto-ai": "Productivity",
  "interview-cop": "Meetings",
  "koed": "Agent builder",
  "mangapage": "Writing",
  "manovella": "AI video",
  "mcpfolio": "Development",
  "microfeed": "Site builder",
  "mindyone": "Automation",
  "multivoice": "AI video",
  "namova": "SEO",
  "not24get": "Productivity",
  "ohmymv": "Music",
  "oide": "Development",
  "oozh-x-riff": "Research",
  "open-deal-kit": "Automation",
  "openeight": "Agent builder",
  "orbyte-labs": "Development",
  "origintracer": "Development",
  "outshot": "AI video",
  "parallel-ai": "Automation",
  "penelope": "Meetings",
  "pipod": "Coding assistant",
  "pitchlight": "Meetings",
  "pushary": "Automation",
  "receit": "Productivity",
  "rendergrid": "Development",
  "runtimo": "AI video",
  "setgo": "Productivity",
  "soreqen-platform": "Development",
  "symbiocit": "Agent builder",
  "tavern-scribe": "Writing",
  "teachme-business-english": "Productivity",
  "tellfold": "Research",
  "trieste": "Development",
  "trovebrief": "Meetings",
  "truce": "Agent builder",
  "ulika": "Site builder",
  "vibecode-surf": "Vibe coding",
  "vidoveli": "Video editing",
  "webbrain": "Agent builder",
  "wrenchlane": "Automation",
  "xuanseal": "Productivity",
  "almma-s-pii-guard": "Productivity",
  "beardstyles-formen": "Images",
  "botric": "SEO",
  "brim-js": "Site builder",
  "cc-harness-studio": "Agent builder",
  "chromeping": "Voice",
  "deskhall": "Agent builder",
  "draftmux": "Writing",
  "fere-ai": "Automation",
  "fleetlayer": "Agent builder",
  "flourish": "Productivity",
  "growfyt": "Productivity",
  "hilbase": "Automation",
  "lanepost": "Development",
  "linkedin-post-composer": "Writing",
  "lopaw": "Productivity",
  "mellow-ai": "Voice",
  "memora": "Productivity",
  "memory-fit": "Automation",
  "mindpal-mcp": "Agent builder",
  "moonbooth": "Automation",
  "playlingo": "Productivity",
  "plexis": "Research",
  "quetzal": "Automation",
  "remio": "Productivity",
  "replume": "Coding assistant",
  "retainiq": "Automation",
  "rowtidy": "Automation",
  "tag": "Writing",
  "trophy": "Agent builder",
  "adctrl": "Automation",
  "aegisdatastra": "Automation",
  "agent-starter": "Agent builder",
  "agora-ai-developer-toolkit": "Development",
  "animama": "Productivity",
  "animateme-ai": "AI video",
  "animg": "AI video",
  "avva": "Agent builder",
  "bel": "Chat assistant",
  "beluga": "Automation",
  "booksfly": "Research",
  "compunity": "Development",
  "confetto": "Chat assistant",
  "contextslicer": "Development",
  "continual-arc": "Research",
  "dearbuddy": "Chat assistant",
  "dekho": "Agent builder",
  "echo": "Chat assistant",
  "ecomup-ai": "Automation",
  "frank": "Productivity",
  "hashfor": "SEO",
  "heycube": "Agent builder",
  "hireme": "Writing",
  "hooop": "Agent builder",
  "inyourdreams": "AI video",
  "ladybird-agentic": "Agent builder",
  "learnxops-debug-coach": "Development",
  "legal-touch-ai": "Voice",
  "magi-2": "AI video",
  "melodious": "AI video",
  "mesakem": "Meetings",
  "mime": "Voice",
  "moat-daily": "Research",
  "nachuan": "Development",
  "neui": "Agent builder",
  "non-ai-hacker-news": "Productivity",
  "oculon": "Agent builder",
  "otobiz": "Agent builder",
  "payagent": "Automation",
  "pippin": "Agent builder",
  "pontia": "Development",
  "runbook-ai": "Automation",
  "saetta": "Coding assistant",
  "scaloom": "Automation",
  "seahelm": "Development",
  "sidedoor": "Automation",
  "slashobserve": "Development",
  "snag": "Automation",
  "soldek": "Automation",
  "squadmind": "Chat assistant",
  "stairtop": "Productivity",
  "superfluid": "Development",
  "superscore-ai-content-factory": "AI video",
  "synapser": "Productivity",
  "tendergenie": "Research",
  "travcozy": "Productivity",
  "tutorials-kit": "Automation",
  "voicehook": "Voice",
  "weardemo": "Images",
  "weekmate-ai-notetaker": "Meetings",
  "well-ai": "Productivity",
  "wideband": "Development",
  "lara-enterprise": "Agent builder",
  "airbot": "Productivity",
  "botza": "Agent builder",
  "graypass": "Agent builder",
  "linguashield": "Research",
  "slash-anywhere": "Productivity"
}
    for (const slug of SLUGS) {
      expect(existing.has(categories[slug]), slug).toBe(true)
      expect(seed(slug).category, slug).toBe(categories[slug])
    }
  })

  it('stores monthly dollar prices, leaves other prices unpublished, and records platforms', () => {
    const priced: Record<(typeof SLUGS)[number], { pricingModel: 'free' | 'freemium' | 'paid'; priceFromUsd: number | null; hasFreeTier: boolean; label: string }> = {
  "thea": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "velohire-ai": {
    "pricingModel": "freemium",
    "priceFromUsd": 9,
    "hasFreeTier": true,
    "label": "Free tier, then $9 and up"
  },
  "webese": {
    "pricingModel": "freemium",
    "priceFromUsd": 16.99,
    "hasFreeTier": true,
    "label": "Free tier, then $16.99 and up"
  },
  "woomool": {
    "pricingModel": "freemium",
    "priceFromUsd": 18,
    "hasFreeTier": true,
    "label": "Free tier, then $18/mo and up, billed annually"
  },
  "writeninja": {
    "pricingModel": "paid",
    "priceFromUsd": 11,
    "hasFreeTier": false,
    "label": "$11/mo and up, billed annually"
  },
  "3way-social": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "acctbot": {
    "pricingModel": "paid",
    "priceFromUsd": 99,
    "hasFreeTier": false,
    "label": "$99 and up"
  },
  "agent-flock": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "ai-video-expander": {
    "pricingModel": "paid",
    "priceFromUsd": 19.9,
    "hasFreeTier": false,
    "label": "$19.90 and up"
  },
  "apply-ready": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $9 once"
  },
  "ar-workflow": {
    "pricingModel": "paid",
    "priceFromUsd": 295,
    "hasFreeTier": false,
    "label": "$295 and up"
  },
  "arbitrica": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "audivise-ai-voice-to-text": {
    "pricingModel": "freemium",
    "priceFromUsd": 1.99,
    "hasFreeTier": true,
    "label": "Free tier, then $1.99 and up"
  },
  "bannerswipe": {
    "pricingModel": "paid",
    "priceFromUsd": 19,
    "hasFreeTier": false,
    "label": "$19 and up"
  },
  "bobble": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "brelato": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "calladhere": {
    "pricingModel": "paid",
    "priceFromUsd": 149,
    "hasFreeTier": false,
    "label": "$149 and up"
  },
  "chartsense-ai": {
    "pricingModel": "paid",
    "priceFromUsd": 29,
    "hasFreeTier": false,
    "label": "$29 and up"
  },
  "clawdtime": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "cullman": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$0.06 per minute"
  },
  "dingdo": {
    "pricingModel": "paid",
    "priceFromUsd": 9.9,
    "hasFreeTier": false,
    "label": "$9.90 and up"
  },
  "ecomeye": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then €39 once"
  },
  "exact-3d-video": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Credits from $5"
  },
  "fleo": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "free-ai-recipe-generator": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "frwrd-to": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "graine-qui-pousse": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then €19 a month"
  },
  "growpython": {
    "pricingModel": "paid",
    "priceFromUsd": 25,
    "hasFreeTier": false,
    "label": "$25 and up"
  },
  "hala-ai": {
    "pricingModel": "paid",
    "priceFromUsd": 150,
    "hasFreeTier": false,
    "label": "$150/mo and up, billed annually"
  },
  "ide-tea-idetea": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "issen": {
    "pricingModel": "paid",
    "priceFromUsd": 29,
    "hasFreeTier": false,
    "label": "$29 and up"
  },
  "k-stra": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "kodare": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "kwave": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "£149 a month"
  },
  "l-eco-di-turing": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "linger": {
    "pricingModel": "freemium",
    "priceFromUsd": 15,
    "hasFreeTier": true,
    "label": "Free tier, then $15 and up"
  },
  "loop-social": {
    "pricingModel": "paid",
    "priceFromUsd": 179,
    "hasFreeTier": false,
    "label": "$179 and up"
  },
  "midswap": {
    "pricingModel": "paid",
    "priceFromUsd": 39,
    "hasFreeTier": false,
    "label": "$39 and up"
  },
  "mingent": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "mtg-agents": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "nedzo": {
    "pricingModel": "paid",
    "priceFromUsd": 99,
    "hasFreeTier": false,
    "label": "$99 and up"
  },
  "offthread": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "othor-ai": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "ottimo-ai": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "overdrive": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "pan-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$4.99 a week"
  },
  "perfos": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "zł599 a month"
  },
  "play-policy-checker": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "ploid": {
    "pricingModel": "paid",
    "priceFromUsd": 200,
    "hasFreeTier": false,
    "label": "$200 and up"
  },
  "portfolio-times": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "prates": {
    "pricingModel": "paid",
    "priceFromUsd": 9.99,
    "hasFreeTier": false,
    "label": "$9.99 and up"
  },
  "proofable": {
    "pricingModel": "freemium",
    "priceFromUsd": 29.99,
    "hasFreeTier": true,
    "label": "Free tier, then $29.99 and up"
  },
  "proxtart": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "pyxa-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$49.99 once"
  },
  "qa-tech": {
    "pricingModel": "paid",
    "priceFromUsd": 89,
    "hasFreeTier": false,
    "label": "$89 and up"
  },
  "rankthesearch": {
    "pricingModel": "paid",
    "priceFromUsd": 19,
    "hasFreeTier": false,
    "label": "$19 and up"
  },
  "reeval-a": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then S/20 a month"
  },
  "replyraven": {
    "pricingModel": "paid",
    "priceFromUsd": 19,
    "hasFreeTier": false,
    "label": "$19 and up"
  },
  "rokan": {
    "pricingModel": "freemium",
    "priceFromUsd": 700,
    "hasFreeTier": true,
    "label": "Free tier, then $700 and up"
  },
  "savedring": {
    "pricingModel": "paid",
    "priceFromUsd": 199,
    "hasFreeTier": false,
    "label": "$199 and up"
  },
  "slay": {
    "pricingModel": "freemium",
    "priceFromUsd": 5.99,
    "hasFreeTier": true,
    "label": "Free tier, then $5.99 and up"
  },
  "soreqen": {
    "pricingModel": "freemium",
    "priceFromUsd": 8,
    "hasFreeTier": true,
    "label": "Free tier, then $8 and up"
  },
  "sriti": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "statefold": {
    "pricingModel": "paid",
    "priceFromUsd": 10,
    "hasFreeTier": false,
    "label": "$10 and up"
  },
  "steerify": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "stickery-ai": {
    "pricingModel": "freemium",
    "priceFromUsd": 2.49,
    "hasFreeTier": true,
    "label": "Free tier, then $2.49 and up"
  },
  "subgrow": {
    "pricingModel": "paid",
    "priceFromUsd": 99,
    "hasFreeTier": false,
    "label": "$99 and up"
  },
  "superserve": {
    "pricingModel": "freemium",
    "priceFromUsd": 20,
    "hasFreeTier": true,
    "label": "Free tier, then $20 and up"
  },
  "surgeshorts": {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19 and up"
  },
  "talira": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "tanwen-ai": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $9 once"
  },
  "taskless": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "tilen": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then BRL 49 a month"
  },
  "vaiyah": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "viaastro": {
    "pricingModel": "paid",
    "priceFromUsd": 14.99,
    "hasFreeTier": false,
    "label": "$14.99 and up"
  },
  "viktor-code": {
    "pricingModel": "freemium",
    "priceFromUsd": 100,
    "hasFreeTier": true,
    "label": "Free tier, then $100 and up"
  },
  "visionflick": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$19 once"
  },
  "warmy": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$19.99 once"
  },
  "watch-reader": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "clipflux": {
    "pricingModel": "freemium",
    "priceFromUsd": 29,
    "hasFreeTier": true,
    "label": "Free tier, then $29 and up"
  },
  "clothesmorph": {
    "pricingModel": "paid",
    "priceFromUsd": 9.9,
    "hasFreeTier": false,
    "label": "$9.90 and up"
  },
  "deskfit": {
    "pricingModel": "paid",
    "priceFromUsd": 12.99,
    "hasFreeTier": false,
    "label": "$12.99 and up"
  },
  "flow-ai-studio": {
    "pricingModel": "paid",
    "priceFromUsd": 9.8,
    "hasFreeTier": false,
    "label": "$9.80/mo and up, billed annually"
  },
  "hey-holly": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "£49 a month"
  },
  "orpheus": {
    "pricingModel": "freemium",
    "priceFromUsd": 19,
    "hasFreeTier": true,
    "label": "Free tier, then $19 and up"
  },
  "statyx": {
    "pricingModel": "paid",
    "priceFromUsd": 14.99,
    "hasFreeTier": false,
    "label": "$14.99 and up"
  },
  "adanotch": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$9.99 a year"
  },
  "adsgroom": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then €49 a month"
  },
  "aisma": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Credits from $1.99"
  },
  "alineo": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "answeredchat": {
    "pricingModel": "paid",
    "priceFromUsd": 99,
    "hasFreeTier": false,
    "label": "$99 and up"
  },
  "apollox": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "CAD 149 a month"
  },
  "audjust-ai-creative-workspace": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "backdoor": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "bookybara": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "byname": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "cadyam": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "car-roast": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "chameleon-icons": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "character-jam": {
    "pricingModel": "freemium",
    "priceFromUsd": 9,
    "hasFreeTier": true,
    "label": "Free tier, then $9 and up"
  },
  "chess-journal": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "cinemation": {
    "pricingModel": "paid",
    "priceFromUsd": 17,
    "hasFreeTier": false,
    "label": "$17 and up"
  },
  "contrl": {
    "pricingModel": "freemium",
    "priceFromUsd": 20,
    "hasFreeTier": true,
    "label": "Free tier, then $20 and up"
  },
  "copilot-trips": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "deskfleet": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "district-assurance": {
    "pricingModel": "paid",
    "priceFromUsd": 39,
    "hasFreeTier": false,
    "label": "$39 and up"
  },
  "dunoya": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "dx-code": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "forge-sec": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "freshstore": {
    "pricingModel": "paid",
    "priceFromUsd": 20,
    "hasFreeTier": false,
    "label": "$20 and up"
  },
  "genkite-ai-ad-generator": {
    "pricingModel": "paid",
    "priceFromUsd": 2.99,
    "hasFreeTier": false,
    "label": "$2.99 and up"
  },
  "get1pct": {
    "pricingModel": "paid",
    "priceFromUsd": 49,
    "hasFreeTier": false,
    "label": "$49 and up"
  },
  "gistbox": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "gistsmith": {
    "pricingModel": "freemium",
    "priceFromUsd": 5.99,
    "hasFreeTier": true,
    "label": "Free tier, then $5.99 and up"
  },
  "gpyou": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$0.02 per GB"
  },
  "heydot": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "hitsi": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "hrthroo": {
    "pricingModel": "paid",
    "priceFromUsd": 199,
    "hasFreeTier": false,
    "label": "$199 and up"
  },
  "iboomto-ai": {
    "pricingModel": "freemium",
    "priceFromUsd": 14.99,
    "hasFreeTier": true,
    "label": "Free tier, then $14.99 and up"
  },
  "interview-cop": {
    "pricingModel": "freemium",
    "priceFromUsd": 9,
    "hasFreeTier": true,
    "label": "Free tier, then $9 and up"
  },
  "koed": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "mangapage": {
    "pricingModel": "paid",
    "priceFromUsd": 9.9,
    "hasFreeTier": false,
    "label": "$9.90 and up"
  },
  "manovella": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "mcpfolio": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "microfeed": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "mindyone": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "€39 a month"
  },
  "multivoice": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then €100 once"
  },
  "namova": {
    "pricingModel": "paid",
    "priceFromUsd": 99,
    "hasFreeTier": false,
    "label": "$99 and up"
  },
  "not24get": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "ohmymv": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Credits from $8.90"
  },
  "oide": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "oozh-x-riff": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "open-deal-kit": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "openeight": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "orbyte-labs": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$0.04 per 1,000"
  },
  "origintracer": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "outshot": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "parallel-ai": {
    "pricingModel": "paid",
    "priceFromUsd": 20,
    "hasFreeTier": false,
    "label": "$20 and up"
  },
  "penelope": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "pipod": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "pitchlight": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "₹4000 a month"
  },
  "pushary": {
    "pricingModel": "paid",
    "priceFromUsd": 9.99,
    "hasFreeTier": false,
    "label": "$9.99 and up"
  },
  "receit": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "rendergrid": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$0.04 per image"
  },
  "runtimo": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "setgo": {
    "pricingModel": "paid",
    "priceFromUsd": 12,
    "hasFreeTier": false,
    "label": "$12 and up"
  },
  "soreqen-platform": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$0.05 per million tokens"
  },
  "symbiocit": {
    "pricingModel": "paid",
    "priceFromUsd": 20,
    "hasFreeTier": false,
    "label": "$20 and up"
  },
  "tavern-scribe": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "teachme-business-english": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$10 per lesson"
  },
  "tellfold": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "trieste": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "trovebrief": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "truce": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "ulika": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "vibecode-surf": {
    "pricingModel": "paid",
    "priceFromUsd": 15,
    "hasFreeTier": false,
    "label": "$15 and up"
  },
  "vidoveli": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "webbrain": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "wrenchlane": {
    "pricingModel": "paid",
    "priceFromUsd": 19,
    "hasFreeTier": false,
    "label": "$19 and up"
  },
  "xuanseal": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then $4.99 once"
  },
  "almma-s-pii-guard": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "beardstyles-formen": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, then Credits from $19.90"
  },
  "botric": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "brim-js": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "cc-harness-studio": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "chromeping": {
    "pricingModel": "paid",
    "priceFromUsd": 9.99,
    "hasFreeTier": false,
    "label": "$9.99 and up"
  },
  "deskhall": {
    "pricingModel": "paid",
    "priceFromUsd": 10,
    "hasFreeTier": false,
    "label": "$10 and up"
  },
  "draftmux": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "fere-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "fleetlayer": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "flourish": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "growfyt": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "hilbase": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "lanepost": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "linkedin-post-composer": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "lopaw": {
    "pricingModel": "paid",
    "priceFromUsd": 19.99,
    "hasFreeTier": false,
    "label": "$19.99 and up"
  },
  "mellow-ai": {
    "pricingModel": "freemium",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free tier, paid plans available"
  },
  "memora": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "memory-fit": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "mindpal-mcp": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "moonbooth": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "playlingo": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "plexis": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "quetzal": {
    "pricingModel": "paid",
    "priceFromUsd": 69,
    "hasFreeTier": false,
    "label": "$69/mo and up, billed annually"
  },
  "remio": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "replume": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "retainiq": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "rowtidy": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "tag": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$5 per use"
  },
  "trophy": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "adctrl": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "aegisdatastra": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "agent-starter": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "agora-ai-developer-toolkit": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "animama": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "animateme-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "animg": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "avva": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "bel": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "beluga": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "booksfly": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "compunity": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "confetto": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "contextslicer": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "continual-arc": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "dearbuddy": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "dekho": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "echo": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "ecomup-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "frank": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "hashfor": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "heycube": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "hireme": {
    "pricingModel": "paid",
    "priceFromUsd": 14.99,
    "hasFreeTier": false,
    "label": "$14.99 and up"
  },
  "hooop": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "inyourdreams": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "ladybird-agentic": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "learnxops-debug-coach": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "legal-touch-ai": {
    "pricingModel": "paid",
    "priceFromUsd": 199,
    "hasFreeTier": false,
    "label": "$199 and up"
  },
  "magi-2": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "melodious": {
    "pricingModel": "paid",
    "priceFromUsd": 50,
    "hasFreeTier": false,
    "label": "$50 and up"
  },
  "mesakem": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "mime": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "moat-daily": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "nachuan": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "neui": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "non-ai-hacker-news": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "oculon": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "$12,000 a year"
  },
  "otobiz": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "payagent": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "pippin": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "pontia": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "runbook-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "saetta": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "scaloom": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "seahelm": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "sidedoor": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "slashobserve": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "snag": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "soldek": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "€1750 a month"
  },
  "squadmind": {
    "pricingModel": "free",
    "priceFromUsd": null,
    "hasFreeTier": true,
    "label": "Free"
  },
  "stairtop": {
    "pricingModel": "paid",
    "priceFromUsd": 99,
    "hasFreeTier": false,
    "label": "$99/mo and up, billed annually"
  },
  "superfluid": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "superscore-ai-content-factory": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "synapser": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "tendergenie": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "travcozy": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "tutorials-kit": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "voicehook": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "weardemo": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "weekmate-ai-notetaker": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "well-ai": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "wideband": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "lara-enterprise": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "airbot": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "botza": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "graypass": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "linguashield": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  },
  "slash-anywhere": {
    "pricingModel": "paid",
    "priceFromUsd": null,
    "hasFreeTier": false,
    "label": "Pricing not published"
  }
}
    const platforms: Record<(typeof SLUGS)[number], string[]> = {
  "thea": [
    "Web"
  ],
  "velohire-ai": [
    "Web"
  ],
  "webese": [
    "Web"
  ],
  "woomool": [
    "Web"
  ],
  "writeninja": [
    "Web"
  ],
  "3way-social": [
    "Web"
  ],
  "acctbot": [
    "Web"
  ],
  "agent-flock": [
    "macOS",
    "Windows",
    "Web"
  ],
  "ai-video-expander": [
    "Web"
  ],
  "apply-ready": [
    "Web"
  ],
  "ar-workflow": [
    "Web"
  ],
  "arbitrica": [
    "Web"
  ],
  "audivise-ai-voice-to-text": [
    "iOS"
  ],
  "bannerswipe": [
    "Web"
  ],
  "bobble": [
    "macOS",
    "Web"
  ],
  "brelato": [
    "Web"
  ],
  "calladhere": [
    "Web"
  ],
  "chartsense-ai": [
    "Web"
  ],
  "clawdtime": [
    "Web"
  ],
  "cullman": [
    "Web"
  ],
  "dingdo": [
    "Web"
  ],
  "ecomeye": [
    "Web"
  ],
  "exact-3d-video": [
    "Web"
  ],
  "fleo": [],
  "free-ai-recipe-generator": [
    "Web"
  ],
  "frwrd-to": [
    "Web"
  ],
  "graine-qui-pousse": [
    "Web"
  ],
  "growpython": [
    "Web"
  ],
  "hala-ai": [
    "Web"
  ],
  "ide-tea-idetea": [],
  "issen": [
    "Web"
  ],
  "k-stra": [
    "Web"
  ],
  "kodare": [
    "Web"
  ],
  "kwave": [
    "Web"
  ],
  "l-eco-di-turing": [
    "Web"
  ],
  "linger": [
    "Web"
  ],
  "loop-social": [
    "Web"
  ],
  "midswap": [
    "Web"
  ],
  "mingent": [
    "Windows",
    "Web"
  ],
  "mtg-agents": [
    "Web"
  ],
  "nedzo": [
    "Web"
  ],
  "offthread": [
    "Web"
  ],
  "othor-ai": [
    "Web"
  ],
  "ottimo-ai": [
    "Web"
  ],
  "overdrive": [],
  "pan-ai": [
    "Web"
  ],
  "perfos": [
    "Web"
  ],
  "play-policy-checker": [
    "Web"
  ],
  "ploid": [
    "Web"
  ],
  "portfolio-times": [
    "Web"
  ],
  "prates": [
    "macOS",
    "Web"
  ],
  "proofable": [
    "Web"
  ],
  "proxtart": [
    "Web"
  ],
  "pyxa-ai": [
    "Web"
  ],
  "qa-tech": [
    "Web"
  ],
  "rankthesearch": [
    "Web"
  ],
  "reeval-a": [
    "Web"
  ],
  "replyraven": [
    "Web"
  ],
  "rokan": [
    "Web"
  ],
  "savedring": [
    "Web"
  ],
  "slay": [
    "Web"
  ],
  "soreqen": [
    "Web"
  ],
  "sriti": [
    "Web"
  ],
  "statefold": [
    "Web"
  ],
  "steerify": [
    "macOS",
    "Web"
  ],
  "stickery-ai": [
    "Web"
  ],
  "subgrow": [
    "Web"
  ],
  "superserve": [
    "Web"
  ],
  "surgeshorts": [
    "Web"
  ],
  "talira": [
    "Web"
  ],
  "tanwen-ai": [
    "Web"
  ],
  "taskless": [
    "Web"
  ],
  "tilen": [
    "Web"
  ],
  "vaiyah": [
    "Web"
  ],
  "viaastro": [
    "Web"
  ],
  "viktor-code": [
    "Web"
  ],
  "visionflick": [
    "Web"
  ],
  "warmy": [
    "macOS",
    "Web"
  ],
  "watch-reader": [
    "Web"
  ],
  "clipflux": [
    "Web"
  ],
  "clothesmorph": [
    "Web"
  ],
  "deskfit": [
    "Web"
  ],
  "flow-ai-studio": [
    "Web"
  ],
  "hey-holly": [
    "Web"
  ],
  "orpheus": [
    "Web"
  ],
  "statyx": [
    "Web"
  ],
  "adanotch": [
    "Web"
  ],
  "adsgroom": [
    "Web"
  ],
  "aisma": [
    "Web"
  ],
  "alineo": [
    "Web"
  ],
  "answeredchat": [
    "Web"
  ],
  "apollox": [
    "Web"
  ],
  "audjust-ai-creative-workspace": [
    "Web"
  ],
  "backdoor": [
    "Web"
  ],
  "bookybara": [
    "Web"
  ],
  "byname": [
    "Web"
  ],
  "cadyam": [
    "macOS",
    "Windows",
    "Linux",
    "Web"
  ],
  "car-roast": [
    "Web"
  ],
  "chameleon-icons": [
    "Web"
  ],
  "character-jam": [
    "Web"
  ],
  "chess-journal": [
    "Web"
  ],
  "cinemation": [
    "Web"
  ],
  "contrl": [
    "Web"
  ],
  "copilot-trips": [
    "Web"
  ],
  "deskfleet": [
    "Web"
  ],
  "district-assurance": [
    "Web"
  ],
  "dunoya": [
    "Web"
  ],
  "dx-code": [
    "Web"
  ],
  "forge-sec": [
    "Web"
  ],
  "freshstore": [
    "Web"
  ],
  "genkite-ai-ad-generator": [
    "Web"
  ],
  "get1pct": [
    "Web"
  ],
  "gistbox": [
    "Chrome"
  ],
  "gistsmith": [
    "macOS",
    "Web"
  ],
  "gpyou": [
    "Web"
  ],
  "heydot": [
    "macOS"
  ],
  "hitsi": [
    "Web"
  ],
  "hrthroo": [
    "Web"
  ],
  "iboomto-ai": [
    "Windows",
    "Web"
  ],
  "interview-cop": [
    "Web"
  ],
  "koed": [
    "Web"
  ],
  "mangapage": [
    "Web"
  ],
  "manovella": [
    "Web"
  ],
  "mcpfolio": [
    "Web"
  ],
  "microfeed": [
    "Web"
  ],
  "mindyone": [
    "Web"
  ],
  "multivoice": [
    "Web"
  ],
  "namova": [
    "Web"
  ],
  "not24get": [
    "Web"
  ],
  "ohmymv": [
    "Web"
  ],
  "oide": [
    "Web"
  ],
  "oozh-x-riff": [
    "Web"
  ],
  "open-deal-kit": [],
  "openeight": [
    "Web"
  ],
  "orbyte-labs": [
    "Web"
  ],
  "origintracer": [
    "Web"
  ],
  "outshot": [
    "Web"
  ],
  "parallel-ai": [
    "Web"
  ],
  "penelope": [
    "Web"
  ],
  "pipod": [
    "Linux",
    "Web"
  ],
  "pitchlight": [
    "Web"
  ],
  "pushary": [
    "Web"
  ],
  "receit": [
    "Web"
  ],
  "rendergrid": [
    "Web"
  ],
  "runtimo": [
    "Web"
  ],
  "setgo": [
    "Web"
  ],
  "soreqen-platform": [
    "Web"
  ],
  "symbiocit": [
    "Web"
  ],
  "tavern-scribe": [
    "Web"
  ],
  "teachme-business-english": [
    "Web"
  ],
  "tellfold": [],
  "trieste": [
    "Web"
  ],
  "trovebrief": [
    "Windows",
    "Web"
  ],
  "truce": [
    "Web"
  ],
  "ulika": [
    "Web"
  ],
  "vibecode-surf": [
    "Web"
  ],
  "vidoveli": [
    "Web"
  ],
  "webbrain": [],
  "wrenchlane": [
    "Web"
  ],
  "xuanseal": [
    "Web"
  ],
  "almma-s-pii-guard": [
    "Chrome"
  ],
  "beardstyles-formen": [
    "Web"
  ],
  "botric": [
    "Web"
  ],
  "brim-js": [
    "Web"
  ],
  "cc-harness-studio": [],
  "chromeping": [
    "Web"
  ],
  "deskhall": [
    "Web"
  ],
  "draftmux": [
    "Web"
  ],
  "fere-ai": [
    "Web"
  ],
  "fleetlayer": [
    "Web"
  ],
  "flourish": [
    "Web"
  ],
  "growfyt": [
    "Web"
  ],
  "hilbase": [
    "Web"
  ],
  "lanepost": [
    "Web"
  ],
  "linkedin-post-composer": [
    "Web"
  ],
  "lopaw": [
    "Web"
  ],
  "mellow-ai": [
    "Web"
  ],
  "memora": [],
  "memory-fit": [
    "Web"
  ],
  "mindpal-mcp": [
    "Web"
  ],
  "moonbooth": [
    "Web"
  ],
  "playlingo": [
    "Web"
  ],
  "plexis": [
    "Web"
  ],
  "quetzal": [
    "Web"
  ],
  "remio": [
    "Web"
  ],
  "replume": [
    "Web"
  ],
  "retainiq": [
    "Web"
  ],
  "rowtidy": [
    "Web"
  ],
  "tag": [
    "Web"
  ],
  "trophy": [
    "Web"
  ],
  "adctrl": [
    "Web"
  ],
  "aegisdatastra": [
    "Web"
  ],
  "agent-starter": [],
  "agora-ai-developer-toolkit": [
    "Web"
  ],
  "animama": [],
  "animateme-ai": [
    "Web"
  ],
  "animg": [
    "Web"
  ],
  "avva": [
    "Web"
  ],
  "bel": [
    "Web"
  ],
  "beluga": [
    "Web"
  ],
  "booksfly": [
    "Web"
  ],
  "compunity": [
    "Web"
  ],
  "confetto": [
    "Web"
  ],
  "contextslicer": [],
  "continual-arc": [
    "Web"
  ],
  "dearbuddy": [
    "Web"
  ],
  "dekho": [
    "Web"
  ],
  "echo": [
    "Web"
  ],
  "ecomup-ai": [
    "Web"
  ],
  "frank": [
    "Web"
  ],
  "hashfor": [
    "Web"
  ],
  "heycube": [
    "Web"
  ],
  "hireme": [
    "Web"
  ],
  "hooop": [
    "Web"
  ],
  "inyourdreams": [
    "Web"
  ],
  "ladybird-agentic": [
    "Web"
  ],
  "learnxops-debug-coach": [
    "Linux",
    "Web"
  ],
  "legal-touch-ai": [
    "Web"
  ],
  "magi-2": [
    "Web"
  ],
  "melodious": [
    "Web"
  ],
  "mesakem": [
    "Web"
  ],
  "mime": [
    "macOS",
    "Windows"
  ],
  "moat-daily": [
    "Web"
  ],
  "nachuan": [],
  "neui": [],
  "non-ai-hacker-news": [
    "Web"
  ],
  "oculon": [
    "Web"
  ],
  "otobiz": [
    "Web"
  ],
  "payagent": [
    "Web"
  ],
  "pippin": [
    "Web"
  ],
  "pontia": [],
  "runbook-ai": [
    "Chrome"
  ],
  "saetta": [
    "Web"
  ],
  "scaloom": [
    "Web"
  ],
  "seahelm": [
    "macOS"
  ],
  "sidedoor": [],
  "slashobserve": [
    "Web"
  ],
  "snag": [
    "Web"
  ],
  "soldek": [
    "Web"
  ],
  "squadmind": [
    "Web"
  ],
  "stairtop": [
    "Web"
  ],
  "superfluid": [
    "macOS",
    "Windows",
    "Web"
  ],
  "superscore-ai-content-factory": [
    "Web"
  ],
  "synapser": [
    "Web"
  ],
  "tendergenie": [
    "Web"
  ],
  "travcozy": [
    "Web"
  ],
  "tutorials-kit": [],
  "voicehook": [
    "Web"
  ],
  "weardemo": [
    "Web"
  ],
  "weekmate-ai-notetaker": [
    "Web"
  ],
  "well-ai": [
    "Web"
  ],
  "wideband": [
    "Web"
  ],
  "lara-enterprise": [
    "Web"
  ],
  "airbot": [
    "Web"
  ],
  "botza": [
    "Web"
  ],
  "graypass": [
    "Web"
  ],
  "linguashield": [
    "Web"
  ],
  "slash-anywhere": [
    "Web"
  ]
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
    for (const slug of ["ecomeye","graine-qui-pousse","kwave","perfos","reeval-a","tilen","hey-holly","adsgroom","mindyone","multivoice","pitchlight","soldek"] as const) {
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

  it('leaves the unwired new tools on the empty affiliate and adds ClipFlux, Aisma, and PerfOS to the approved set', () => {
    const wired = ['clipflux', 'aisma', 'perfos'] as const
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
    expect(seed('clipflux').affiliate).toEqual({
      hasProgram: true,
      network: null,
      sourceUrl: null,
      status: 'active',
      commissionNote: '20% of every subscription for 12 months, up to $189 per Pro customer',
      affiliateUrl: 'https://clipflux.ai/r/mark',
    })
    expect(seed('clipflux').allowedHosts).toEqual(['clipflux.ai', 'clipflux.ai/r/mark'])
    expect(servesAffiliateLink('clipflux', 'https://clipflux.ai/r/mark', 'active')).toBe(true)
    expect(servesAffiliateLink('clipflux', 'https://clipflux.ai/r/mark', 'inactive')).toBe(false)
    expect(servesAffiliateLink('clipflux', 'https://clipflux.ai/', 'active')).toBe(false)
    expect(seed('aisma').affiliate).toEqual({
      hasProgram: true,
      network: null,
      sourceUrl: null,
      status: 'active',
      commissionNote: '25% for 12 months.',
      affiliateUrl: 'https://www.aisma.ai/p?via=mark-a3a5bf',
    })
    expect(seed('aisma').allowedHosts).toEqual(['aisma.ai', 'www.aisma.ai/p?via=mark-a3a5bf'])
    expect(servesAffiliateLink('aisma', 'https://www.aisma.ai/p?via=mark-a3a5bf', 'active')).toBe(true)
    expect(servesAffiliateLink('aisma', 'https://www.aisma.ai/p?via=mark-a3a5bf', 'inactive')).toBe(false)
    expect(servesAffiliateLink('aisma', 'https://aisma.ai/developers', 'active')).toBe(false)
    expect(seed('perfos').affiliate).toEqual({
      hasProgram: true,
      network: null,
      sourceUrl: null,
      status: 'active',
      commissionNote: "50% of each referred customer's first payment, plus 10% of their payments for the following 6 months (net amount actually paid)",
      affiliateUrl: 'https://perfos.pl/en/start?src=bestbotfor',
    })
    expect(seed('perfos').allowedHosts).toEqual(['perfos.pl', 'perfos.pl/en/start?src=bestbotfor'])
    expect(servesAffiliateLink('perfos', 'https://perfos.pl/en/start?src=bestbotfor', 'active')).toBe(true)
    expect(servesAffiliateLink('perfos', 'https://perfos.pl/en/start?src=bestbotfor', 'inactive')).toBe(false)
    expect(servesAffiliateLink('perfos', 'https://perfos.pl/', 'active')).toBe(false)
    const catalog = readFileSync(new URL('../data/catalog.ts', import.meta.url), 'utf8')
    const scoutBlock = catalog.slice(catalog.indexOf('Bot scout 2026-11-30, part B'))
    const cuts = [
      ["// affiliate: approved and seeded active. Tracking URL https://clipflux.ai/r/mark", "slug: 'clothesmorph'"],
      ["// affiliate: approved and seeded active. Tracking URL https://www.aisma.ai/p?via=mark-a3a5bf", "slug: 'alineo'"],
      ["// affiliate: approved and seeded active. Tracking URL https://perfos.pl/en/start?src=bestbotfor", "slug: 'play-policy-checker'"],
      ["// affiliate: approved and seeded active. Tracking URL https://gen.new/r/C3XulvleKgt0", "slug: 'localinbox'"],
    ] as const
    let withoutWired = scoutBlock
    for (const [startMark, endSlug] of [...cuts].reverse()) {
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
    expect(scoutBlock).toContain('https://clipflux.ai/r/mark')
    expect(scoutBlock).toContain('https://www.aisma.ai/p?via=mark-a3a5bf')
    expect(scoutBlock).toContain('https://perfos.pl/en/start?src=bestbotfor')
    expect(scoutBlock).not.toContain('BLACKFRIDAY')
    expect(scoutBlock).toContain('SCOUTED_2026_11_30')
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
