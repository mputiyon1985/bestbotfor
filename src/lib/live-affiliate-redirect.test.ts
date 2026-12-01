import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'
import { resolveGoRedirect, resolveHeadGoRedirect } from './go-redirect'

/**
 * Destinations /go produced on main for the two live programs, before this
 * branch's SubID. ElevenLabs is PartnerStack, so the branch adds sid; the
 * tracking URL underneath stays the one on main. Synthesia has no SubID param.
 */
const MAIN_GO = {
  elevenlabs: 'https://try.elevenlabs.io/8hbaa9knuwda?utm_source=bestbotfor&utm_medium=referral&utm_campaign=direct',
  synthesia: 'https://www.synthesia.io/?via=mark-putiyon&utm_source=bestbotfor&utm_medium=referral&utm_campaign=direct',
} as const

async function go(slug: string, search = '') {
  const tool = toolSeeds.find((item) => item.slug === slug)
  if (!tool) throw new Error(slug)
  return resolveGoRedirect({
    headers: new Headers(),
    ip: null,
    siteUrl: 'https://bestbotfor.com',
    search,
    seedUrl: tool.url,
    seedAffiliateUrl: tool.affiliate.affiliateUrl ?? null,
    seedAffiliateStatus: tool.affiliate.status,
    seedNetwork: tool.affiliate.network,
    allowedHosts: [...tool.allowedHosts],
    limit: async () => ({ ok: true }),
    loadTool: async () => ({
      id: 1,
      url: tool.url,
      affiliateUrl: tool.affiliate.affiliateUrl ?? null,
      affiliateStatus: tool.affiliate.status,
      network: tool.affiliate.network,
    }),
  })
}

describe('live affiliate redirects match main', () => {
  it('keeps the ElevenLabs and Synthesia URLs main uses today', async () => {
    expect(toolSeeds.find((tool) => tool.slug === 'elevenlabs')?.affiliate.affiliateUrl).toBe(
      'https://try.elevenlabs.io/8hbaa9knuwda',
    )
    expect(toolSeeds.find((tool) => tool.slug === 'synthesia')?.affiliate.affiliateUrl).toBe(
      'https://www.synthesia.io?via=mark-putiyon',
    )

    const eleven = await go('elevenlabs')
    expect(eleven).toMatchObject({
      status: 302,
      location: MAIN_GO.elevenlabs,
      click: { affiliate: true, programId: 1, subIdParam: 'sid' },
    })

    const synthesia = await go('synthesia')
    expect(synthesia).toMatchObject({
      status: 302,
      location: MAIN_GO.synthesia,
      click: { affiliate: true, programId: 1, subIdParam: null },
    })
  })

  it('sends Descript, Murf, Papermark, DocsAlot, and Sendr to their exact tracking links', async () => {
    const activated = {
      descript: {
        stored: 'https://get.descript.com/mr4pi3y6tp4s',
        location: 'https://get.descript.com/mr4pi3y6tp4s?utm_source=bestbotfor&utm_medium=referral&utm_campaign=direct',
        subIdParam: 'sid',
        official: 'https://www.descript.com/',
      },
      murf: {
        stored: 'https://get.murf.ai/pxci5cc1lpk2',
        location: 'https://get.murf.ai/pxci5cc1lpk2?utm_source=bestbotfor&utm_medium=referral&utm_campaign=direct',
        subIdParam: null,
        official: 'https://murf.ai/',
      },
      papermark: {
        stored: 'https://refer.papermark.com/mark',
        location: 'https://refer.papermark.com/mark?utm_source=bestbotfor&utm_medium=referral&utm_campaign=direct',
        subIdParam: null,
        official: 'https://www.papermark.com/',
      },
      docsalot: {
        stored: 'https://docsalot.dev/?utm-source=bestbotfor',
        location: 'https://docsalot.dev/?utm-source=bestbotfor',
        subIdParam: null,
        official: 'https://docsalot.dev/',
      },
      sendr: {
        stored: 'https://sendr.cello.so/LOp5fYtd9Jc',
        location: 'https://sendr.cello.so/LOp5fYtd9Jc',
        subIdParam: null,
        official: 'https://www.sendr.ai/',
      },
      'julius-ai': {
        stored: 'https://julius.dub.link/mark-putiyon',
        location: 'https://julius.dub.link/mark-putiyon',
        subIdParam: null,
        official: 'https://julius.ai/',
      },
      'context-dev': {
        stored: 'https://link.context.dev/mark-putiyon',
        location: 'https://link.context.dev/mark-putiyon',
        subIdParam: null,
        official: 'https://context.dev/',
      },
      videco: {
        stored: 'https://videco.io?via=mark276',
        location: 'https://videco.io?via=mark276',
        subIdParam: null,
        official: 'https://videco.io/',
      },
      getimg: {
        stored: 'https://refer.getimg.ai/mark-putiyon',
        location: 'https://refer.getimg.ai/mark-putiyon',
        subIdParam: null,
        official: 'https://getimg.ai/',
      },
      rankfender: {
        stored: 'https://rankfender.com/r/mark',
        location: 'https://rankfender.com/r/mark',
        subIdParam: null,
        official: 'https://rankfender.com/',
      },
      polylane: {
        stored: 'https://go.polylane.com/mark-putiyon',
        location: 'https://go.polylane.com/mark-putiyon',
        subIdParam: null,
        official: 'https://polylane.com/',
      },
      snapdub: {
        stored: 'https://snapdub.ai?via=bestbotfor',
        location: 'https://snapdub.ai?via=bestbotfor',
        subIdParam: null,
        official: 'https://snapdub.ai/',
      },
      'authoric-ai': {
        stored: 'https://authoric.ai/?ref=markputiyo50',
        location: 'https://authoric.ai/?ref=markputiyo50',
        subIdParam: null,
        official: 'https://authoricai.com/',
      },
      'deed-page': {
        stored: 'https://deed.page/?ref=aff-mk6svt3s',
        location: 'https://deed.page/?ref=aff-mk6svt3s',
        subIdParam: null,
        official: 'https://deed.page/',
      },
      nexscope: {
        stored: 'https://www.nexscope.ai/?fpr=mark-c56b83',
        location: 'https://www.nexscope.ai/?fpr=mark-c56b83',
        subIdParam: null,
        official: 'https://www.nexscope.ai/',
      },
      clipflux: {
        stored: 'https://clipflux.ai?via=mark',
        location: 'https://clipflux.ai?via=mark',
        subIdParam: null,
        official: 'https://clipflux.ai/',
      },
      aisma: {
        stored: 'https://www.aisma.ai/p?via=mark-a3a5bf',
        location: 'https://www.aisma.ai/p?via=mark-a3a5bf',
        subIdParam: null,
        official: 'https://aisma.ai/developers',
      },
      'gen-new': {
        stored: 'https://gen.new/r/C3XulvleKgt0',
        location: 'https://gen.new/r/C3XulvleKgt0',
        subIdParam: null,
        official: 'https://gen.new/',
      },
      burncaps: {
        stored: 'https://burncaps.app/?ref=bestbotfor',
        location: 'https://burncaps.app/?ref=bestbotfor',
        subIdParam: null,
        official: 'https://burncaps.app/',
      },
      'joonoo-art': {
        stored: 'https://joonoo.art/v/AA044157',
        location: 'https://joonoo.art/v/AA044157',
        subIdParam: null,
        official: 'https://joonoo.art/create-comic',
      },
      perfos: {
        stored: 'https://perfos.pl/en/start?src=bestbotfor',
        location: 'https://perfos.pl/en/start?src=bestbotfor',
        subIdParam: null,
        official: 'https://perfos.pl/',
      },
    } as const

    for (const [slug, expected] of Object.entries(activated)) {
      expect(toolSeeds.find((tool) => tool.slug === slug)?.affiliate.affiliateUrl).toBe(expected.stored)
      const outcome = await go(slug)
      expect(outcome, slug).toMatchObject({
        status: 302,
        location: expected.location,
        click: { affiliate: true, programId: 1, subIdParam: expected.subIdParam },
      })
      expect(resolveHeadGoRedirect(slug), slug).toMatchObject({ status: 302, location: expected.official })
    }
  })

  it('sends Videco and the DocsAlot plan aliases to their exact links and drops any inbound query', async () => {
    const docsalot = toolSeeds.find((tool) => tool.slug === 'docsalot')
    if (!docsalot) throw new Error('docsalot')
    const plans = {
      'docsalot-startup': 'https://buy.stripe.com/dRmbJ197SdjH3jRa8f2Ji08',
      'docsalot-team': 'https://buy.stripe.com/eVqbJ1bg02F3f2z4NV2Ji07',
    } as const
    for (const [slug, tracking] of Object.entries(plans)) {
      expect(resolveHeadGoRedirect(slug), slug).toMatchObject({ status: 302, location: 'https://docsalot.dev/' })
      for (const search of ['', '?utm_source=x', '?utm_source=x&utm_medium=email&foo=1', '?ref=other']) {
        const outcome = await resolveGoRedirect({
          headers: new Headers(),
          ip: null,
          siteUrl: 'https://bestbotfor.com',
          search,
          seedUrl: docsalot.url,
          seedAffiliateUrl: tracking,
          seedAffiliateStatus: 'active',
          seedNetwork: null,
          allowedHosts: [...docsalot.allowedHosts],
          limit: async () => ({ ok: true }),
          loadTool: async () => ({
            id: 1,
            url: docsalot.url,
            affiliateUrl: tracking,
            affiliateStatus: 'active',
            network: null,
          }),
        })
        expect(outcome, `${slug}${search}`).toMatchObject({
          status: 302,
          location: tracking,
          click: { affiliate: true, programId: 1, subIdParam: null },
        })
      }
    }
    for (const search of ['', '?utm_source=x', '?utm_source=x&utm_medium=email&foo=1', '?ref=other']) {
      const outcome = await go('videco', search)
      expect(outcome, search).toMatchObject({
        status: 302,
        location: 'https://videco.io?via=mark276',
        click: { affiliate: true, programId: 1, subIdParam: null },
      })
    }
  })

  it('sends /go/snapdub to the exact tracking link and drops any inbound query', async () => {
    const tracking = 'https://snapdub.ai?via=bestbotfor'
    expect(resolveHeadGoRedirect('snapdub')).toMatchObject({ status: 302, location: 'https://snapdub.ai/' })
    for (const search of ['', '?utm_source=x', '?utm_source=x&utm_medium=email&foo=1', '?ref=other']) {
      const outcome = await go('snapdub', search)
      expect(outcome, search).toMatchObject({
        status: 302,
        location: tracking,
        click: { affiliate: true, programId: 1, subIdParam: null },
      })
      expect(outcome.status === 302 && outcome.location.includes('utm_'), search).toBe(false)
      expect(outcome.status === 302 && outcome.location.includes('externalId'), search).toBe(false)
    }
  })

  it('sends /go for Authoric AI, deed.page, Nexscope, ClipFlux, Aisma, Gen.new, Burncaps, Joonoo, and PerfOS to their exact tracking links and drops any inbound query', async () => {
    const wired = {
      'authoric-ai': { tracking: 'https://authoric.ai/?ref=markputiyo50', official: 'https://authoricai.com/' },
      'deed-page': { tracking: 'https://deed.page/?ref=aff-mk6svt3s', official: 'https://deed.page/' },
      nexscope: { tracking: 'https://www.nexscope.ai/?fpr=mark-c56b83', official: 'https://www.nexscope.ai/' },
      clipflux: { tracking: 'https://clipflux.ai?via=mark', official: 'https://clipflux.ai/' },
      aisma: { tracking: 'https://www.aisma.ai/p?via=mark-a3a5bf', official: 'https://aisma.ai/developers' },
      'gen-new': { tracking: 'https://gen.new/r/C3XulvleKgt0', official: 'https://gen.new/' },
      burncaps: { tracking: 'https://burncaps.app/?ref=bestbotfor', official: 'https://burncaps.app/' },
      'joonoo-art': { tracking: 'https://joonoo.art/v/AA044157', official: 'https://joonoo.art/create-comic' },
      perfos: { tracking: 'https://perfos.pl/en/start?src=bestbotfor', official: 'https://perfos.pl/' },
    } as const
    for (const [slug, expected] of Object.entries(wired)) {
      expect(resolveHeadGoRedirect(slug), slug).toMatchObject({ status: 302, location: expected.official })
      for (const search of ['', '?utm_source=x', '?utm_source=x&utm_medium=email&foo=1', '?ref=other']) {
        const outcome = await go(slug, search)
        expect(outcome, `${slug}${search}`).toMatchObject({
          status: 302,
          location: expected.tracking,
          click: { affiliate: true, programId: 1, subIdParam: null },
        })
        expect(outcome.status === 302 && outcome.location.includes('utm_'), `${slug}${search}`).toBe(false)
        expect(outcome.status === 302 && outcome.location.includes('externalId'), `${slug}${search}`).toBe(false)
      }
    }
  })

  it('sends /go/polylane to the exact tracking link and drops any inbound query', async () => {
    const tracking = 'https://go.polylane.com/mark-putiyon'
    expect(resolveHeadGoRedirect('polylane')).toMatchObject({ status: 302, location: 'https://polylane.com/' })
    for (const search of ['', '?utm_source=x', '?utm_source=x&utm_medium=email&foo=1', '?ref=other']) {
      const outcome = await go('polylane', search)
      expect(outcome, search).toMatchObject({
        status: 302,
        location: tracking,
        click: { affiliate: true, programId: 1, subIdParam: null },
      })
    }
  })

  it('sends /go/rankfender to the exact tracking link and drops any inbound query', async () => {
    const tracking = 'https://rankfender.com/r/mark'
    expect(resolveHeadGoRedirect('rankfender')).toMatchObject({ status: 302, location: 'https://rankfender.com/' })
    for (const search of ['', '?utm_source=x', '?utm_source=x&utm_medium=email&foo=1', '?ref=other']) {
      const outcome = await go('rankfender', search)
      expect(outcome, search).toMatchObject({
        status: 302,
        location: tracking,
        click: { affiliate: true, programId: 1, subIdParam: null },
      })
    }
  })

  it('sends /go/getimg to the exact tracking link and drops any inbound query', async () => {
    const tracking = 'https://refer.getimg.ai/mark-putiyon'
    expect(resolveHeadGoRedirect('getimg')).toMatchObject({ status: 302, location: 'https://getimg.ai/' })
    for (const search of ['', '?utm_source=x', '?utm_source=x&utm_medium=email&foo=1', '?ref=other']) {
      const outcome = await go('getimg', search)
      expect(outcome, search).toMatchObject({
        status: 302,
        location: tracking,
        click: { affiliate: true, programId: 1, subIdParam: null },
      })
    }
  })

  it('sends /go/julius to the exact Dub link and drops any inbound query', async () => {
    const tracking = 'https://julius.dub.link/mark-putiyon'
    expect(resolveHeadGoRedirect('julius')).toMatchObject({ status: 302, location: 'https://julius.ai/' })
    expect(resolveHeadGoRedirect('julius-ai')).toMatchObject({ status: 302, location: 'https://julius.ai/' })
    for (const search of ['', '?utm_source=x', '?utm_source=x&utm_medium=email&foo=1', '?ref=other']) {
      const outcome = await go('julius-ai', search)
      expect(outcome, search).toMatchObject({
        status: 302,
        location: tracking,
        click: { affiliate: true, programId: 1, subIdParam: null },
      })
    }
  })
})
