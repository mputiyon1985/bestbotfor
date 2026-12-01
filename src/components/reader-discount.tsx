import type { ReaderDiscount } from '@/lib/reader-discount'

export function ReaderDiscountNote({ offer }: { offer: ReaderDiscount }) {
  return (
    <p className="text-sm" data-reader-discount={offer.slug} data-reader-discount-code={offer.code}>
      {offer.text}
    </p>
  )
}

export function ReaderDiscountList({ offers }: { offers: readonly ReaderDiscount[] }) {
  if (offers.length === 0) return null
  return (
    <div className="space-y-2" data-reader-discounts>
      {offers.map((offer) => (
        <ReaderDiscountNote key={offer.slug} offer={offer} />
      ))}
    </div>
  )
}
