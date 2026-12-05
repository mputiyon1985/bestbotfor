import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { ANNUAL_BILLED_SLUGS, isAnnualBilledSlug } from './annual-billed'
import { priceLabel } from './format'
import { TOOL_DESCRIPTION_MAX, toolMetaDescription } from './tool-meta'

const ANNUAL_PRICE: Record<(typeof ANNUAL_BILLED_SLUGS)[number], string> = {
  perplexity: 'Free tier, then $17/mo and up, billed annually',
  'lalal-ai': 'Free tier, then $7.50/mo and up, billed annually',
  agentspot: 'Free tier, then $1,650/mo and up, billed annually',
  'viggle-jst-2': 'Free tier, then $10.39/mo and up, billed annually',
  lottiefiles: '$19.99/mo and up, billed annually',
  youart: 'Free tier, then $7.99/mo and up, billed annually',
  bytevoice: 'Free tier, then $12/mo and up, billed annually',
  wron: '$4.99/mo and up, billed annually',
  'mermaid-flow': 'Free tier, then $10/mo and up, billed annually',
  'arcade-ai-video': 'Free tier, then $49/mo and up, billed annually',
  'ody-ai-phone': '$15/mo and up, billed annually',
  baylo: '$5.42/mo and up, billed annually',
  klistra: 'Free tier, then $20/mo and up, billed annually',
  'busabase': 'Free tier, then $10/mo and up, billed annually',
  'spendifique': 'Free tier, then $9/mo and up, billed annually',
  'vidza-ai': 'Free tier, then $12/mo and up, billed annually',
  'cocomusic': 'Free tier, then $10.40/mo and up, billed annually',
  'tropic-arts': '$15/mo and up, billed annually',
  'longtermemory': '$7/mo and up, billed annually',
  'modeqa': 'Free tier, then $39/mo and up, billed annually',
  'webless-agents': '$599/mo and up, billed annually',
  foliogen: 'Free tier, then $6/mo and up, billed annually',
  atlon: 'Free tier, then $10/mo and up, billed annually',
  cotypist: 'Free tier, then $6/mo and up, billed annually',
  'woomool': 'Free tier, then $18/mo and up, billed annually',
  'writeninja': '$11/mo and up, billed annually',
  'hala-ai': '$150/mo and up, billed annually',
  'flow-ai-studio': '$9.80/mo and up, billed annually',
  'quetzal': '$69/mo and up, billed annually',
  'stairtop': '$99/mo and up, billed annually',
  'hiresome': '$6.15/mo and up, billed annually',
  'pagecrit': 'Free tier, then $19/mo and up, billed annually',
  'magi-ai-video-generator': '$9.90/mo and up, billed annually',
  'atelier': "Free tier, then $16.58/mo and up, billed annually",
  'ilovegpt': "Free tier, then $9.99/mo and up, billed annually",
  'movalune-ai': "$8.33/mo and up, billed annually",
  'nuxa': "$4/mo and up, billed annually",
  'nicescribe': "Free tier, then $10/mo and up, billed annually",
  'marquee': "Free tier, then $15.99/mo and up, billed annually",
  'statementsight': "$13.49/mo and up, billed annually",
  'gluestack': "Free tier, then $6/mo and up, billed annually",
  'peacify': "Free tier, then $8/mo and up, billed annually",
}

function metaLead(tool: { name: string; vendor: string; shortDesc: string }): string {
  return `${tool.name} by ${tool.vendor}: ${tool.shortDesc.trim().replace(/\.?$/, '.')}`
}

/** A cut ends at a space in the lead, so the ellipsis does not split a word. */
function expectWordBoundary(description: string, lead: string, slug: string) {
  const at = description.indexOf('…')
  if (at === -1) return
  const before = description.slice(0, at)
  expect(lead.startsWith(before), `${slug} ${description}`).toBe(true)
  const next = lead[before.length]
  expect(next === undefined || /\s/.test(next), `${slug} cut mid-word: ${description}`).toBe(true)
}

const seed = (slug: string) => {
  const tool = toolSeeds.find((item) => item.slug === slug)
  if (!tool) throw new Error(`missing ${slug}`)
  return tool
}

describe('annual-billed price labels', () => {
  it('marks every annual-list tool on the card label and the search snippet', () => {
    expect([...ANNUAL_BILLED_SLUGS]).toEqual(['perplexity', 'lalal-ai', 'agentspot', 'viggle-jst-2', 'lottiefiles', 'youart', 'bytevoice', 'wron', 'mermaid-flow', 'arcade-ai-video', 'ody-ai-phone', 'baylo', 'klistra', 'busabase', 'spendifique', 'vidza-ai', 'cocomusic', 'tropic-arts', 'longtermemory', 'modeqa', 'webless-agents', 'foliogen', 'atlon', 'cotypist', 'woomool', 'writeninja', 'hala-ai', 'flow-ai-studio', 'quetzal', 'stairtop', "hiresome", "pagecrit", "magi-ai-video-generator", "atelier", "ilovegpt", "movalune-ai", "nuxa", "nicescribe", "marquee", "statementsight", "gluestack", "peacify"])
    for (const slug of ANNUAL_BILLED_SLUGS) {
      const tool = seed(slug)
      expect(priceLabel(tool), slug).toBe(ANNUAL_PRICE[slug])
      expect(priceLabel(tool), slug).toContain('/mo')
      expect(tool.longDesc, slug).toMatch(/billed annually/i)
      const snippet = toolMetaDescription(tool)
      expect(snippet, slug).toContain(ANNUAL_PRICE[slug])
      expect(snippet, slug).toContain('billed annually')
      expect(snippet.length, slug).toBeLessThanOrEqual(TOOL_DESCRIPTION_MAX)
      expectWordBoundary(snippet, metaLead(tool), slug)
    }
  })

  it('cuts the AgentSpot snippet on a word and keeps the monthly annual price', () => {
    expect(toolMetaDescription(seed('agentspot'))).toBe(
      'AgentSpot by ThoughtSpot: A shared workspace where teams build agents, workflows and apps on business… Price: Free tier, then $1,650/mo and up, billed annually.',
    )
  })

  it('takes the suffix from the annual list, not a one-off AgentSpot string', () => {
    const agentspot = seed('agentspot')
    expect(priceLabel(agentspot)).toBe('Free tier, then $1,650/mo and up, billed annually')
    expect(priceLabel({ ...agentspot, slug: 'not-on-the-list' })).toBe('Free tier, then $1,650 and up')
    expect(isAnnualBilledSlug('agentspot')).toBe(true)
    expect(isAnnualBilledSlug('krisp')).toBe(false)
    expect(priceLabel(seed('krisp'))).not.toContain('billed annually')
    expect(priceLabel(seed('krisp'))).not.toContain('/mo')
  })

  it('keeps AgentSpot freemium because the pricing page lists a free plan', () => {
    expect(seed('agentspot')).toMatchObject({ pricingModel: 'freemium', hasFreeTier: true, priceFromUsd: 1650 })
  })

  it('leaves Pika and Resemble AI without a free tier', () => {
    // pika.art/faq: Free plan, no monthly credit allowance (packs only).
    // resemble.ai/pricing: Flex is $0/mo pay-as-you-go with no included usage.
    expect(seed('pika')).toMatchObject({ pricingModel: 'freemium', hasFreeTier: false })
    expect(seed('resemble-ai')).toMatchObject({ pricingModel: 'freemium', hasFreeTier: false })
  })
})
