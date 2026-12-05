import { describe, expect, it } from 'vitest'
import { padUsdCents, priceLabel } from './format'

describe('USD price label decimals', () => {
  it('pads a one-decimal USD amount to two decimals and leaves other amounts alone', () => {
    expect(padUsdCents('Free tier, then $7.9 once')).toBe('Free tier, then $7.90 once')
    expect(padUsdCents('$7.99 and up')).toBe('$7.99 and up')
    expect(padUsdCents('$0.015 per hour')).toBe('$0.015 per hour')
    expect(padUsdCents('$1,234.5 once')).toBe('$1,234.50 once')
    expect(padUsdCents('€7.9 a month')).toBe('€7.9 a month')
  })

  it('renders AI Object Remover as $7.90, not $7.9', () => {
    expect(
      priceLabel({
        slug: 'ai-object-remover',
        pricingModel: 'freemium',
        hasFreeTier: true,
        priceFromUsd: null,
      }),
    ).toBe('Free tier, then $7.90 once')
  })

  it('renders NiceScribe as $10/mo billed annually', () => {
    expect(
      priceLabel({
        slug: 'nicescribe',
        pricingModel: 'freemium',
        hasFreeTier: true,
        priceFromUsd: 10,
      }),
    ).toBe('Free tier, then $10/mo and up, billed annually')
  })
})
