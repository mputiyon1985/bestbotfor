import { describe, expect, it } from 'vitest'
import { exactPinnedTrackingUrl, outboundPageType, withOutboundUtm } from './outbound-utm'

describe('outbound UTMs', () => {
  it('maps paths to page types without echoing the path', () => {
    expect(outboundPageType('/')).toBe('home')
    expect(outboundPageType('direct')).toBe('direct')
    expect(outboundPageType('/tools/cursor')).toBe('tool')
    expect(outboundPageType('/compare/chatgpt-vs-claude')).toBe('compare')
    expect(outboundPageType('/alternatives/jasper')).toBe('alternatives')
    expect(outboundPageType('/guides/x')).toBe('guide')
    expect(outboundPageType('/<script>')).toBe('other')
  })

  it('adds ours when the URL has no utm_*', () => {
    const url = new URL(withOutboundUtm('https://cursor.com/?ref=abc', 'tool'))
    expect(url.searchParams.get('ref')).toBe('abc')
    expect(url.searchParams.get('utm_source')).toBe('bestbotfor')
    expect(url.searchParams.get('utm_medium')).toBe('referral')
    expect(url.searchParams.get('utm_campaign')).toBe('tool')
  })

  it('never overwrites or mixes with existing UTMs', () => {
    const affiliate = 'https://partner.example/?utm_source=impact&utm_medium=affiliate'
    expect(withOutboundUtm(affiliate, 'tool')).toBe(affiliate)
    const upper = 'https://partner.example/?UTM_Campaign=x'
    expect(withOutboundUtm(upper, 'tool')).toBe(upper)
    const hyphen = 'https://docsalot.dev/?utm-source=bestbotfor'
    expect(withOutboundUtm(hyphen, 'direct')).toBe(hyphen)
    const cello = 'https://sendr.cello.so/LOp5fYtd9Jc'
    expect(withOutboundUtm(cello, 'direct')).toBe(cello)
    expect(withOutboundUtm(cello, 'tool')).toBe(cello)
    expect(withOutboundUtm(`${cello}?utm_source=x&foo=1`, 'direct')).toBe(cello)
    const julius = 'https://julius.dub.link/mark-putiyon'
    expect(withOutboundUtm(julius, 'direct')).toBe(julius)
    expect(withOutboundUtm(julius, 'tool')).toBe(julius)
    expect(withOutboundUtm(`${julius}?utm_source=x&foo=1`, 'direct')).toBe(julius)
    const context = 'https://link.context.dev/mark-putiyon'
    expect(withOutboundUtm(context, 'direct')).toBe(context)
    expect(withOutboundUtm(context, 'tool')).toBe(context)
    expect(withOutboundUtm(`${context}?utm_source=x&foo=1`, 'direct')).toBe(context)
    const getimg = 'https://refer.getimg.ai/mark-putiyon'
    expect(withOutboundUtm(getimg, 'direct')).toBe(getimg)
    expect(withOutboundUtm(getimg, 'tool')).toBe(getimg)
    expect(withOutboundUtm(`${getimg}?utm_source=x&foo=1`, 'direct')).toBe(getimg)
    const rankfender = 'https://rankfender.com/r/mark'
    expect(withOutboundUtm(rankfender, 'direct')).toBe(rankfender)
    expect(withOutboundUtm(rankfender, 'tool')).toBe(rankfender)
    expect(withOutboundUtm(`${rankfender}?utm_source=x&foo=1`, 'direct')).toBe(rankfender)
    expect(withOutboundUtm('https://rankfender.com/', 'direct')).toContain('utm_source=bestbotfor')
    const polylane = 'https://go.polylane.com/mark-putiyon'
    expect(withOutboundUtm(polylane, 'direct')).toBe(polylane)
    expect(withOutboundUtm(polylane, 'tool')).toBe(polylane)
    expect(withOutboundUtm(`${polylane}?utm_source=x&foo=1`, 'direct')).toBe(polylane)
    expect(withOutboundUtm('https://polylane.com/', 'direct')).toContain('utm_source=bestbotfor')
    const snapdub = 'https://snapdub.ai?via=bestbotfor'
    expect(exactPinnedTrackingUrl(snapdub)).toBe(snapdub)
    expect(exactPinnedTrackingUrl('https://snapdub.ai/?via=bestbotfor')).toBe(snapdub)
    expect(exactPinnedTrackingUrl('https://snapdub.ai/')).toBeNull()
    expect(exactPinnedTrackingUrl('https://snapdub.ai?via=other')).toBeNull()
    expect(exactPinnedTrackingUrl('https://snapdub.ai?via=bestbotfor&utm_source=x')).toBeNull()
    expect(withOutboundUtm(snapdub, 'direct')).toBe(snapdub)
    expect(withOutboundUtm(snapdub, 'tool')).toBe(snapdub)
    expect(withOutboundUtm('https://snapdub.ai/?via=bestbotfor', 'direct')).toBe(snapdub)
    expect(withOutboundUtm('https://snapdub.ai/', 'direct')).toContain('utm_source=bestbotfor')
    expect(withOutboundUtm('https://snapdub.ai/', 'direct')).not.toContain('via=')
    const startup = 'https://buy.stripe.com/dRmbJ197SdjH3jRa8f2Ji08'
    const team = 'https://buy.stripe.com/eVqbJ1bg02F3f2z4NV2Ji07'
    expect(withOutboundUtm(startup, 'direct')).toBe(startup)
    expect(withOutboundUtm(`${startup}?utm_source=x&foo=1`, 'tool')).toBe(startup)
    expect(withOutboundUtm(team, 'direct')).toBe(team)
    expect(withOutboundUtm(`${team}?utm_source=x`, 'direct')).toBe(team)
    const videco = 'https://videco.io?via=mark276'
    expect(withOutboundUtm(videco, 'direct')).toBe(videco)
    expect(withOutboundUtm(videco, 'tool')).toBe(videco)
    expect(withOutboundUtm('https://videco.io/?via=mark276', 'direct')).toBe(videco)
    expect(withOutboundUtm('https://videco.io/', 'direct')).toContain('utm_source=bestbotfor')
    const authoric = 'https://authoric.ai/?ref=markputiyo50'
    expect(withOutboundUtm(authoric, 'direct')).toBe(authoric)
    expect(withOutboundUtm(authoric, 'tool')).toBe(authoric)
    expect(withOutboundUtm('https://authoricai.com/', 'direct')).toContain('utm_source=bestbotfor')
    const deed = 'https://deed.page/?ref=aff-mk6svt3s'
    expect(withOutboundUtm(deed, 'direct')).toBe(deed)
    expect(withOutboundUtm('https://deed.page/', 'direct')).toContain('utm_source=bestbotfor')
    const nexscope = 'https://www.nexscope.ai/?fpr=mark-c56b83'
    expect(withOutboundUtm(nexscope, 'direct')).toBe(nexscope)
    expect(withOutboundUtm('https://www.nexscope.ai/', 'direct')).toContain('utm_source=bestbotfor')
    const clipflux = 'https://clipflux.ai/r/mark'
    expect(withOutboundUtm(clipflux, 'direct')).toBe(clipflux)
    expect(withOutboundUtm(clipflux, 'tool')).toBe(clipflux)
    expect(withOutboundUtm(`${clipflux}?utm_source=x&foo=1`, 'direct')).toBe(clipflux)
    expect(exactPinnedTrackingUrl('https://clipflux.ai/?via=mark')).toBeNull()
    expect(withOutboundUtm('https://clipflux.ai/', 'direct')).toContain('utm_source=bestbotfor')
    expect(withOutboundUtm('https://clipflux.ai/', 'direct')).not.toContain('via=')
    const aisma = 'https://www.aisma.ai/p?via=mark-a3a5bf'
    expect(withOutboundUtm(aisma, 'direct')).toBe(aisma)
    expect(withOutboundUtm(aisma, 'tool')).toBe(aisma)
    expect(withOutboundUtm('https://aisma.ai/developers', 'direct')).toContain('utm_source=bestbotfor')
    const genNew = 'https://gen.new/r/C3XulvleKgt0'
    expect(withOutboundUtm(genNew, 'direct')).toBe(genNew)
    expect(withOutboundUtm(genNew, 'tool')).toBe(genNew)
    expect(withOutboundUtm('https://gen.new/r/C3XulvleKgt0?x=1', 'direct')).toBe(genNew)
    expect(withOutboundUtm('https://gen.new/', 'direct')).toContain('utm_source=bestbotfor')
    const burncaps = 'https://burncaps.app/?ref=bestbotfor'
    expect(withOutboundUtm(burncaps, 'direct')).toBe(burncaps)
    expect(withOutboundUtm(burncaps, 'tool')).toBe(burncaps)
    expect(withOutboundUtm('https://burncaps.app/', 'direct')).toContain('utm_source=bestbotfor')
    const joonoo = 'https://joonoo.art/v/AA044157'
    expect(withOutboundUtm(joonoo, 'direct')).toBe(joonoo)
    expect(withOutboundUtm(joonoo, 'tool')).toBe(joonoo)
    expect(withOutboundUtm('https://joonoo.art/v/AA044157?x=1', 'direct')).toBe(joonoo)
    expect(withOutboundUtm('https://joonoo.art/create-comic', 'direct')).toContain('utm_source=bestbotfor')
    const perfos = 'https://perfos.pl/en/start?src=bestbotfor'
    expect(withOutboundUtm(perfos, 'direct')).toBe(perfos)
    expect(withOutboundUtm(perfos, 'tool')).toBe(perfos)
    expect(withOutboundUtm('https://perfos.pl/', 'direct')).toContain('utm_source=bestbotfor')
  })

  it('keeps the host', () => {
    expect(new URL(withOutboundUtm('https://www.synthesia.io/a', 'best')).host).toBe('www.synthesia.io')
  })
})
