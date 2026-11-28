import { deedAt, mortgageOf } from '@shared/data/board'
import type { MonopolyView, OwnedTile, TradeSide } from '@shared/protocol'
import { ownedAt } from './holdings'

// What a side of an offer is worth, for the composer's hint. A hint only: a
// set is worth what the two players say.

/** A get-out-of-jail card, by the bail it saves. */
const CARD_VALUE = 50

export const EMPTY_SIDE: TradeSide = { cash: 0, tiles: [], cards: 0 }

/** Cash a player may hand over: not what they bid as the auction's high, not what they owe (the engine's `spendable`). */
export function freeCash(view: MonopolyView, id: string): number {
  const cash = view.players.find((p) => p.id === id)?.cash ?? 0
  const held = view.auction?.high?.who === id ? view.auction.high.amount : 0
  const owed = view.debts.reduce((sum, d) => sum + (d.who === id ? d.amount : 0), 0)
  return Math.max(0, cash - held - owed)
}

export function sideValue(side: TradeSide, tiles: readonly OwnedTile[]): number {
  const deeds = side.tiles.reduce((sum, t) => {
    const deed = deedAt(t)
    if (!deed) return sum
    return sum + (ownedAt(tiles, t)?.mortgaged ? mortgageOf(deed) : deed.price)
  }, 0)
  return side.cash + deeds + side.cards * CARD_VALUE
}

export const sideEmpty = (side: TradeSide): boolean => side.cash === 0 && side.tiles.length === 0 && side.cards === 0

/** In the sender's words: who the offer favours, by the deeds' printed prices. */
export function balanceHint(give: TradeSide, get: TradeSide, tiles: readonly OwnedTile[]): { line: string; lean: 'even' | 'mine' | 'theirs' } {
  const out = sideValue(give, tiles)
  const back = sideValue(get, tiles)
  const gap = Math.abs(out - back)
  if (gap <= Math.max(20, Math.max(out, back) * 0.1)) return { line: 'على الورق: متوازنة', lean: 'even' }
  return back > out ? { line: `على الورق: لصالحك بـ ${String(gap)}`, lean: 'mine' } : { line: `على الورق: لصالحه بـ ${String(gap)}`, lean: 'theirs' }
}
