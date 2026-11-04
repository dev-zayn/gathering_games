import { WORDS } from '../data/words'
import { place } from '../lib/css'
import { Act } from './Act'

interface Props {
  price: number
  x: number
  y: number
  ms: number
}

/** A painted board dropped on the space: for sale, and how much. It swings on its nails. */
export function ForSaleSign({ price, x, y, ms }: Props) {
  const top = y - 58
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(x, top - 70, -14, 1) },
        { offset: 0.18, opacity: 1, transform: place(x, top + 4, 8, 1) },
        { offset: 0.28, opacity: 1, transform: place(x, top, -5, 1) },
        { offset: 0.38, opacity: 1, transform: place(x, top, 3, 1) },
        { offset: 0.48, opacity: 1, transform: place(x, top, -1, 1) },
        { offset: 0.88, opacity: 1, transform: place(x, top, 0, 1) },
        { offset: 1, opacity: 0, transform: place(x, top - 10, 0, 0.96) },
      ]}
      ms={ms}
      rest={4}
      className="absolute start-0 top-0"
    >
      <div dir="rtl" className="paper-face flex flex-col items-center rounded-control border-2 border-paper-ink px-3 pt-0.5 pb-1 shadow-court">
        <span className="whitespace-nowrap font-deed text-14 leading-tight font-bold text-crimson">{WORDS.forSale}</span>
        <bdi className="font-decree text-24 leading-none text-paper-ink">{price}</bdi>
      </div>
    </Act>
  )
}
