/** Public reader offers shown on tool and compare pages. Codes are not member-only. */
export const READER_DISCOUNTS = [
  {
    slug: 'perfos',
    code: 'BESTBOTFOR10',
    text: 'New customers get 10% off the first payment with code BESTBOTFOR10.',
  },
] as const

export type ReaderDiscount = (typeof READER_DISCOUNTS)[number]

export function readerDiscountFor(slug: string): ReaderDiscount | undefined {
  return READER_DISCOUNTS.find((item) => item.slug === slug)
}

export function readerDiscountsFor(slugs: readonly string[]): ReaderDiscount[] {
  const found: ReaderDiscount[] = []
  for (const slug of slugs) {
    const offer = readerDiscountFor(slug)
    if (offer && !found.some((item) => item.slug === offer.slug)) found.push(offer)
  }
  return found
}
