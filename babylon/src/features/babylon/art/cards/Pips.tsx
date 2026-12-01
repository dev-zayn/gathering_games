import { SUIT_INK } from '../palette'
import { PIPS } from './layout'
import { SUIT_PATH } from './suits'
import type { Suit } from '@shared/run/types'

/** The pips of a number card, 2 to 10. */
export function Pips({ count, suit }: { count: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10; suit: Suit }) {
  const { size, at } = PIPS[count]
  const k = size / 24
  return (
    <g fill={SUIT_INK[suit]}>
      {at.map(([x, y]) => (
        <path key={`${String(x)}-${String(y)}`} d={SUIT_PATH[suit]} transform={`translate(${String(x - size / 2)} ${String(y - size / 2)}) scale(${String(k)})`} />
      ))}
    </g>
  )
}
