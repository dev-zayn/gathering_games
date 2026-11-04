import { START_CASH } from '@shared/data/board'
import { shownOf, type Shown } from '@shared/shown'
import type { MonopolyView } from '@shared/protocol'

/** The table before a game's first line: nobody has a token, a deed or a coin spent. */
export function freshShown(view: MonopolyView): Shown {
  const s = shownOf(view)
  for (const p of view.players) {
    s.tokens[p.id] = null
    s.at[p.id] = 0
    s.cash[p.id] = START_CASH
    s.jail[p.id] = false
    s.out[p.id] = false
    s.jailCards[p.id] = 0
  }
  return { ...s, tiles: {}, houses: 32, hotels: 12, pot: 0, dice: null, turn: null, round: 0 }
}
