import type { Card } from '@shared/run/types'
import { SUITS } from '@shared/run/types'

/** The hand sorted: by rank (high first, then suit), or by suit (then rank, high first). */
export function sortHand(hand: readonly number[], cards: Readonly<Record<number, Card>>, by: 'rank' | 'suit'): number[] {
  const suit = (c: Card) => SUITS.indexOf(c.suit)
  return [...hand].sort((a, b) => {
    const x = cards[a]
    const y = cards[b]
    if (!x || !y) return 0
    if (by === 'rank') return y.rank - x.rank || suit(x) - suit(y)
    return suit(x) - suit(y) || y.rank - x.rank
  })
}
