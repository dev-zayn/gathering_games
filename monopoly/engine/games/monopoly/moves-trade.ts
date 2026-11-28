import { deedAt } from '../../../shared/data/board'
import { TRADE_MS, P, isOut, say, busy, type State } from './rules'
import { isTradable, spendable } from './assets'
import { transfer } from './money'
import { announceSets } from './moves-build'
import type { TradeSide, TradeView } from '../../../shared/protocol'

// Trades: cash, deeds and jail cards in any mix, at any moment of play.
// Offers stay between the two; everything is checked again on acceptance,
// because only what exists at that moment can change hands.

/** Untrusted JSON to a side of a trade, or null. */
function sideOf(raw: unknown): TradeSide | null {
  if (typeof raw !== 'object' || raw === null) return null
  const { cash, tiles, cards } = raw as { cash?: unknown; tiles?: unknown; cards?: unknown }
  if (typeof cash !== 'number' || !Number.isInteger(cash) || cash < 0) return null
  if (typeof cards !== 'number' || !Number.isInteger(cards) || cards < 0) return null
  if (!Array.isArray(tiles) || tiles.length > 28) return null
  const list: number[] = []
  for (const t of tiles as unknown[]) {
    if (typeof t !== 'number' || !Number.isInteger(t) || deedAt(t) === null || list.includes(t)) return null
    list.push(t)
  }
  return { cash, tiles: list, cards }
}

/** Does this player hold it all, in a state it may change hands? */
function sideError(s: State, who: string, side: TradeSide, mine: boolean): string | null {
  // A debtor may still trade (selling a deed is how a debt is raised), only not hand over what is owed.
  if (side.cash > 0 && spendable(s, who) < side.cash) return mine ? 'ما عندك فلوس كافية' : 'ما عنده هالمبلغ'
  if (P(s, who).cards.length < side.cards) return mine ? 'ما عندك هالواسطة' : 'ما عنده هالواسطة'
  for (const t of side.tiles) {
    if (s.tiles[t]?.owner !== who) return mine ? 'هذا الطابو مو ملكك' : 'هذا الطابو مو ملكه'
    if (!isTradable(s, t)) return 'بالمجموعة بنايات: بيعها أول'
  }
  return null
}

export function offer(s: State, me: string, to: unknown, rawGive: unknown, rawGet: unknown): string | null {
  if (s.phase !== 'play') return 'مو هسه'
  if (typeof to !== 'string' || !s.p[to] || isOut(s, to)) return 'هذا اللاعب مو باللعبة'
  if (to === me) return 'ما تگدر تتبادل ويّا نفسك'
  if (s.trades.some((t) => t.from === me)) return 'عندك عرض مفتوح: انتظره أو الغيه'
  const give = sideOf(rawGive)
  const get = sideOf(rawGet)
  if (!give || !get) return 'العرض مو صحيح'
  if (give.cash + give.cards + give.tiles.length + get.cash + get.cards + get.tiles.length === 0) return 'العرض فارغ'
  const bad = sideError(s, me, give, true) ?? sideError(s, to, get, false)
  if (bad) return bad
  const id = s.nextTrade
  s.nextTrade += 1
  s.offerRound[me] = s.round
  say(s, { k: 'tradeSent', id, from: me, to })
  s.trades.push({ id, from: me, to, give, get, until: busy(s) + TRADE_MS })
  return null
}

const find = (s: State, id: unknown): TradeView | null => s.trades.find((t) => t.id === id) ?? null

/** One side's assets across to the other, every bit of it an event. */
function hand(s: State, from: string, to: string, side: TradeSide): void {
  transfer(s, from, to, side.cash, 'trade')
  for (const tile of side.tiles) {
    const t = s.tiles[tile]
    if (!t) continue
    t.owner = to
    say(s, { k: 'deed', tile, to, why: 'trade' })
  }
  for (let i = 0; i < side.cards; i++) {
    const deck = P(s, from).cards.shift()
    if (!deck) continue
    say(s, { k: 'jailCard', who: from, deck, delta: -1 })
    P(s, to).cards.push(deck)
    say(s, { k: 'jailCard', who: to, deck, delta: 1 })
  }
}

export function accept(s: State, me: string, id: unknown): string | null {
  if (s.phase !== 'play') return 'مو هسه'
  const t = find(s, id)
  if (t?.to !== me) return 'ماكو هيچ عرض'
  const bad = sideError(s, t.from, t.give, false) ?? sideError(s, me, t.get, true)
  if (bad) return bad
  s.trades = s.trades.filter((x) => x.id !== t.id)
  say(s, { k: 'tradeDone', id: t.id, from: t.from, to: me, give: t.give, get: t.get })
  hand(s, t.from, me, t.give)
  hand(s, me, t.from, t.get)
  P(s, t.from).stats.trades += 1
  P(s, me).stats.trades += 1
  announceSets(s, me, t.give.tiles)
  announceSets(s, t.from, t.get.tiles)
  return null
}

export function reject(s: State, me: string, id: unknown): string | null {
  const t = find(s, id)
  if (t?.to !== me) return 'ماكو هيچ عرض'
  s.trades = s.trades.filter((x) => x.id !== t.id)
  say(s, { k: 'tradeNo', id: t.id, from: t.from, to: me, how: 'rejected' })
  return null
}

export function cancelOffer(s: State, me: string, id: unknown): string | null {
  const t = find(s, id)
  if (t?.from !== me) return 'ماكو هيچ عرض'
  s.trades = s.trades.filter((x) => x.id !== t.id)
  say(s, { k: 'tradeNo', id: t.id, from: me, to: t.to, how: 'cancelled' })
  return null
}

/** Is an open offer still good? */
export const offerGood = (s: State, t: TradeView): boolean => sideError(s, t.from, t.give, false) === null && sideError(s, t.to, t.get, true) === null
