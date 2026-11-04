import type { TokenId } from '@shared/data/tokens'
import { place } from '../lib/css'
import { Act } from './Act'
import { TokenSticker } from './TokenSticker'

interface Props {
  token: TokenId | null
  name: string
  total: number
  x: number
  y: number
  ms: number
  /** When the dice have stopped and the sum shows, ms. */
  showAt: number
}

/** Under the dice while rolling for who goes first: who threw, and the sum when they stop. */
export function OrderTag({ token, name, total, x, y, ms, showAt }: Props) {
  const s = showAt / ms
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(x, y, 0, 0.9) },
        { offset: s, opacity: 0, transform: place(x, y + 6, 0, 0.7) },
        { offset: s + 0.1, opacity: 1, transform: place(x, y, 0, 1.12) },
        { offset: s + 0.16, opacity: 1, transform: place(x, y, 0, 1) },
        { offset: 0.92, opacity: 1, transform: place(x, y, 0, 1) },
        { offset: 1, opacity: 0, transform: place(x, y, 0, 1) },
      ]}
      ms={ms}
      rest={3}
      className="absolute start-0 top-0"
    >
      <div dir="rtl" className="flex items-center gap-2 rounded-card bg-velvet-deep px-3 py-1 shadow-court">
        <TokenSticker token={token} className="size-9" />
        <span className="max-w-32 truncate font-decree text-18 text-paper-lit">{name}</span>
        <bdi className="font-decree text-32 leading-none text-gold-lit text-outline">{total}</bdi>
      </div>
    </Act>
  )
}
