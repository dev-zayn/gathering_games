// The cards as the screen names them: suits, ranks, finishes, and what a card
// is worth when it scores. RULES.md, "Cards".

import { RANKS, SUITS } from '../types'
import type { Card, Finish, Rank, Suit } from '../types'

export const SUIT_NAMES: Readonly<Record<Suit, string>> = {
  sun: 'شمس',
  moon: 'هلال',
  star: 'نجمة',
  spade: 'مسحاة',
}

/** The corner label: '2'…'10', then 'J', 'Q', 'K', 'A'. */
export const RANK_LABELS: Readonly<Record<Rank, string>> = {
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: '10',
  11: 'J',
  12: 'Q',
  13: 'K',
  14: 'A',
}

/** What a rank is called: its number, or «ولد» «بنت» «شايب» «آص». */
export const RANK_NAMES: Readonly<Record<Rank, string>> = {
  ...RANK_LABELS,
  11: 'ولد',
  12: 'بنت',
  13: 'شايب',
  14: 'آص',
}

export const FINISH_NAMES: Readonly<Record<Finish, string>> = {
  glazed: 'مزجّج',
  inscribed: 'منقوش',
  golden: 'مذهّب',
}

/** Points a card adds when it scores: 2–10 their number, J Q K 10, A 11. */
export function cardValue(card: Pick<Card, 'rank'>): number {
  if (card.rank === 14) return 11
  return Math.min(card.rank, 10)
}

/** A card's name: «آص شمس», «7 هلال». */
export const cardName = (card: Pick<Card, 'rank' | 'suit'>): string =>
  `${RANK_NAMES[card.rank]} ${SUIT_NAMES[card.suit]}`

/** The starting 52: ids 1–52, suits sun, moon, star, spade, ranks 2→A in each. */
export function startingDeck(): Card[] {
  return SUITS.flatMap((suit, s) =>
    RANKS.map((rank, r) => ({ id: s * 13 + r + 1, rank, suit, finish: null })),
  )
}
