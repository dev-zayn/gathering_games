import { place } from '../lib/css'
import { Act } from './Act'

interface Props {
  amount: number
  name: string
  x: number
  y: number
  ms: number
}

/** A new high bid: the figure thumps up, big, with who said it. */
export function BidBump({ amount, name, x, y, ms }: Props) {
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(x, y + 8, 0, 0.55) },
        { offset: 0.13, opacity: 1, transform: place(x, y - 4, -2, 1.28) },
        { offset: 0.27, opacity: 1, transform: place(x, y, 0, 1) },
        { offset: 0.74, opacity: 1, transform: place(x, y, 0, 1) },
        { offset: 1, opacity: 0, transform: place(x, y - 14, 0, 0.94) },
      ]}
      ms={ms}
      className="absolute start-0 top-0"
    >
      <div dir="rtl" className="flex flex-col items-center">
        <bdi className="font-decree text-64 leading-none text-gold-lit text-outline">{amount}</bdi>
        <span className="max-w-48 truncate rounded-control bg-velvet-deep px-3 font-decree text-18 leading-tight text-paper-lit">{name}</span>
      </div>
    </Act>
  )
}
