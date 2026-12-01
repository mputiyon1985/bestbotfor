import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ReaderDiscountList, ReaderDiscountNote } from '@/components/reader-discount'
import { readerDiscountFor, readerDiscountsFor } from './reader-discount'

describe('reader discounts', () => {
  it('shows the PerfOS reader code on the tool offer and on Meta-ads comparison pairs', () => {
    const offer = readerDiscountFor('perfos')
    expect(offer).toMatchObject({ slug: 'perfos', code: 'BESTBOTFOR10' })
    expect(offer?.text).toContain('BESTBOTFOR10')
    expect(offer?.text).toContain('10% off the first payment')
    expect(readerDiscountFor('burncaps')).toBeUndefined()
    expect(readerDiscountsFor(['playad', 'perfos']).map((item) => item.slug)).toEqual(['perfos'])
    expect(readerDiscountsFor(['perfos', 'adsgroom']).map((item) => item.slug)).toEqual(['perfos'])
    expect(readerDiscountsFor(['playad', 'adsgroom'])).toEqual([])
    const html = renderToStaticMarkup(createElement(ReaderDiscountNote, { offer: offer! }))
    expect(html).toContain('BESTBOTFOR10')
    expect(html).toContain('data-reader-discount="perfos"')
    const list = renderToStaticMarkup(createElement(ReaderDiscountList, { offers: readerDiscountsFor(['perfos', 'playad']) }))
    expect(list).toContain('BESTBOTFOR10')
  })
})
