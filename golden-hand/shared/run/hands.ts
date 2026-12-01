// What a set of played cards makes: the best hand and the cards that make it,
// and every shape the cards contain (for the charms that ask). RULES.md,
// "Hands" and "Contains".

import type { Card, HandType, Rank } from './types'

/** The cards of each rank, in the order given. */
function byRank(cards: readonly Card[]): Map<Rank, Card[]> {
  const out = new Map<Rank, Card[]>()
  for (const c of cards) {
    const list = out.get(c.rank)
    if (list) list.push(c)
    else out.set(c.rank, [c])
  }
  return out
}

/** Five cards of one suit. */
export const isFlush = (cards: readonly Card[]): boolean =>
  cards.length === 5 && cards.every((c) => c.suit === cards[0]?.suit)

/** Five different ranks in a row; the ace high (10 J Q K A) or low (A 2 3 4 5), never both. */
export function isStraight(cards: readonly Card[]): boolean {
  if (cards.length !== 5) return false
  const ranks = [...new Set(cards.map((c) => c.rank))].sort((a, b) => a - b)
  if (ranks.length !== 5) return false
  const [lo, , , , hi] = ranks as [number, number, number, number, number]
  return hi - lo === 4 || ranks.join() === '2,3,4,5,14'
}

/** The rank groups, biggest first (then the higher rank). */
function groups(cards: readonly Card[]): Card[][] {
  return [...byRank(cards).values()].sort(
    (a, b) => b.length - a.length || (b[0]?.rank ?? 0) - (a[0]?.rank ?? 0),
  )
}

/** The ids of `from` that are in `pick`, in `from`'s order. */
const inOrder = (from: readonly Card[], pick: readonly Card[]): number[] =>
  from.filter((c) => pick.includes(c)).map((c) => c.id)

/**
 * The best hand the cards make and its scoring cards (ids, in the order the
 * cards were given). An empty list is a `high` with nothing scoring.
 */
export function evaluate(cards: readonly Card[]): { hand: HandType; scoring: number[] } {
  const all = cards.map((c) => c.id)
  const [first = [], second = []] = groups(cards)
  const flush = isFlush(cards)
  const straight = isStraight(cards)

  if (first.length >= 5) return { hand: 'five', scoring: all }
  if (straight && flush) return { hand: 'straightFlush', scoring: all }
  if (first.length === 4) return { hand: 'four', scoring: inOrder(cards, first) }
  if (first.length === 3 && second.length === 2) return { hand: 'fullHouse', scoring: all }
  if (flush) return { hand: 'flush', scoring: all }
  if (straight) return { hand: 'straight', scoring: all }
  if (first.length === 3) return { hand: 'three', scoring: inOrder(cards, first) }
  if (first.length === 2 && second.length === 2) return { hand: 'twoPair', scoring: inOrder(cards, [...first, ...second]) }
  if (first.length === 2) return { hand: 'pair', scoring: inOrder(cards, first) }
  // No two share a rank: the highest is a single card (an ace is highest).
  const top = cards.reduce<Card | null>((best, c) => (best === null || c.rank > best.rank ? c : best), null)
  return { hand: 'high', scoring: top ? [top.id] : [] }
}

/**
 * Every shape the cards contain, whatever the hand is called: a full house
 * contains a pair, two pairs and a three; a four a pair and a three; a five a
 * pair, a three and a four; a straight flush a straight and a flush.
 */
export function contains(cards: readonly Card[]): Set<HandType> {
  const out = new Set<HandType>()
  if (cards.length === 0) return out
  out.add('high')
  const sizes = groups(cards).map((g) => g.length)
  const top = sizes[0] ?? 0
  const pairs = sizes.filter((n) => n >= 2).length
  if (top >= 2) out.add('pair')
  if (top >= 3) out.add('three')
  if (top >= 4) out.add('four')
  if (top >= 5) out.add('five')
  if (pairs >= 2) out.add('twoPair')
  if (top === 3 && pairs >= 2) out.add('fullHouse')
  const flush = isFlush(cards)
  const straight = isStraight(cards)
  if (flush) out.add('flush')
  if (straight) out.add('straight')
  if (flush && straight) out.add('straightFlush')
  return out
}
