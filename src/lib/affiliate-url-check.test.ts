import { describe, expect, it } from 'vitest'
import { affiliateUrlCheckMethod } from './affiliate-url-check'

describe('affiliate URL check method', () => {
  it('uses GET only for the Gen.new issued path and keeps HEAD as the default', () => {
    expect(affiliateUrlCheckMethod('https://gen.new/r/C3XulvleKgt0')).toBe('GET')
    expect(affiliateUrlCheckMethod('https://gen.new/r/C3XulvleKgt0?x=1')).toBe('GET')
    expect(affiliateUrlCheckMethod('https://gen.new/')).toBe('HEAD')
    expect(affiliateUrlCheckMethod('https://burncaps.app/?ref=bestbotfor')).toBe('HEAD')
    expect(affiliateUrlCheckMethod('https://joonoo.art/v/AA044157')).toBe('HEAD')
    expect(affiliateUrlCheckMethod('https://perfos.pl/en/start?src=bestbotfor')).toBe('HEAD')
    expect(affiliateUrlCheckMethod('https://deed.page/?ref=aff-mk6svt3s')).toBe('HEAD')
    expect(affiliateUrlCheckMethod('https://www.aisma.ai/p?via=mark-a3a5bf')).toBe('HEAD')
  })
})
