// A simple, decent player: fights every trial, plays the best-scoring cards it
// can find, throws toward a flush, a straight or pairs when its hand is weak,
// and shops for charms and tickets keeping some money for interest. The tests'
// opponent and the front door's demo. Pure: the same run, the same move.

import { cardValue } from './data/cards'
import { ITEMS } from './data/items'
import { cardOf, curseOf } from './derived'
import { scorePlay } from './score'
import { shopMove } from './bot-shop'
import { HAND_TYPES } from './types'
import type { Card, OwnedItem, Run, RunAction, Suit } from './types'

/** Every way to choose 1–5 cards (exactly 5, or the whole hand, under the dandy), in hand order. */
function choices(hand: readonly number[], fiveOnly: boolean): number[][] {
  const out: number[][] = []
  const n = hand.length
  const sizes = fiveOnly ? [Math.min(5, n)] : [1, 2, 3, 4, 5]
  for (let mask = 1; mask < 1 << n; mask++) {
    const pick = hand.filter((_, i) => (mask >> i) & 1)
    if (sizes.includes(pick.length)) out.push(pick)
  }
  return out
}

/** The best play: the highest score, then the most cards (they cycle the deck). */
function bestPlay(run: Run): { cards: number[]; score: number } {
  let best = { cards: [] as number[], score: -1 }
  for (const cards of choices(run.hand, curseOf(run) === 'dandy')) {
    const { score } = scorePlay(run, cards)
    if (score > best.score || (score === best.score && cards.length > best.cards.length)) best = { cards, score }
  }
  return best
}

const handCards = (run: Run): Card[] => run.hand.map((id) => cardOf(run, id)).filter((c) => c !== null)

const lowFirst = (a: Card, b: Card): number => cardValue(a) - cardValue(b) || a.rank - b.rank

/** The most common suit in the hand and how many. */
function topSuit(cards: readonly Card[]): [Suit, number] {
  const count = new Map<Suit, number>()
  for (const c of cards) count.set(c.suit, (count.get(c.suit) ?? 0) + 1)
  return [...count.entries()].reduce<[Suit, number]>((a, b) => (b[1] > a[1] ? b : a), ['heart', 0])
}

/** Up to 5 cards to throw: off-suit toward a flush, outside a straight's window, or the lonely low ones. */
function throwAway(run: Run): number[] {
  const cards = handCards(run)
  const [suit, n] = topSuit(cards)
  if (n >= 4 || (n === 3 && run.discards >= 2)) {
    return cards.filter((c) => c.suit !== suit).sort(lowFirst).slice(0, 5).map((c) => c.id)
  }
  const ranks = new Set(cards.flatMap((c) => (c.rank === 14 ? [1, 14] : [c.rank])))
  for (let lo = 10; lo >= 1; lo--) {
    const window = [lo, lo + 1, lo + 2, lo + 3, lo + 4]
    if (window.filter((r) => ranks.has(r)).length < 4) continue
    const keep = new Set<number>()
    const kept: number[] = []
    for (const c of cards) {
      const r = window.includes(c.rank) ? c.rank : c.rank === 14 && lo === 1 ? 1 : 0
      if (r !== 0 && !keep.has(r)) {
        keep.add(r)
        kept.push(c.id)
      }
    }
    return cards.filter((c) => !kept.includes(c.id)).sort(lowFirst).slice(0, 5).map((c) => c.id)
  }
  const counts = new Map<number, number>()
  for (const c of cards) counts.set(c.rank, (counts.get(c.rank) ?? 0) + 1)
  const lonely = cards.filter((c) => counts.get(c.rank) === 1).sort(lowFirst)
  const out = (lonely.length > 0 ? lonely : [...cards].sort(lowFirst)).slice(0, 5)
  return out.map((c) => c.id)
}

/** The cards an trick should go on now, or null to keep it for later. */
function trickTargets(run: Run, item: OwnedItem): number[] | null {
  const cards = handCards(run)
  const id = item.id
  const suitOf: Partial<Record<string, Suit>> = { 'trick:heart': 'heart', 'trick:diamond': 'diamond', 'trick:club': 'club', 'trick:spade': 'spade' }
  const suit = suitOf[id]
  if (suit !== undefined) {
    const have = cards.filter((c) => c.suit === suit).length
    const others = cards.filter((c) => c.suit !== suit).sort((a, b) => lowFirst(b, a))
    if (have >= 5 || have + Math.min(3, others.length) < 5) return null
    return others.slice(0, Math.min(3, 5 - have)).map((c) => c.id)
  }
  if (id === 'trick:rise') {
    const c = cards.find((x) => x.rank < 14 && cards.some((y) => y !== x && y.rank === x.rank + 1))
    return c ? [c.id] : null
  }
  if (id === 'trick:vanish') {
    if (cards.length <= 3) return null
    const counts = new Map<number, number>()
    for (const c of cards) counts.set(c.rank, (counts.get(c.rank) ?? 0) + 1)
    const lonely = cards.filter((c) => counts.get(c.rank) === 1).sort(lowFirst)
    return lonely.length > 0 ? lonely.slice(0, 2).map((c) => c.id) : null
  }
  if (id === 'trick:copy') {
    const counts = new Map<number, number>()
    for (const c of cards) counts.set(c.rank, (counts.get(c.rank) ?? 0) + 1)
    const top = [...cards].sort((a, b) => (counts.get(b.rank) ?? 0) - (counts.get(a.rank) ?? 0) || b.rank - a.rank)[0]
    return top ? [top.id] : null
  }
  // The finishes: on the cards of the best play, which score right away.
  const max = ITEMS[id].cards[1]
  const best = bestPlay(run).cards.map((x) => cardOf(run, x)).filter((c): c is Card => c !== null && c.finish === null)
  return best.length > 0 ? best.slice(0, max).map((c) => c.id) : null
}

/** A ticket or the treasure now, an trick when it has cards to go on. */
export function itemMove(run: Run): RunAction | null {
  for (const item of run.items) {
    const info = ITEMS[item.id]
    if (info.cards[1] === 0) return { type: 'use', item: item.uid }
    if (run.stage !== 'trial') continue
    const cards = trickTargets(run, item)
    if (cards !== null) return { type: 'use', item: item.uid, cards }
  }
  return null
}

function trialMove(run: Run): RunAction {
  const item = itemMove(run)
  if (item) return item
  const best = bestPlay(run)
  const needed = run.target - run.total
  if (best.score >= needed || run.discards <= 0) return { type: 'play', cards: best.cards }
  // Below the pace the trial asks: throw for something better.
  const away = best.score * run.plays < needed ? throwAway(run) : []
  return away.length > 0 ? { type: 'discard', cards: away } : { type: 'play', cards: best.cards }
}

/** Fight, unless slipping past a guard gives a ticket for the hand it plays most. */
function mapMove(run: Run): RunAction {
  const gift = run.gift
  if (run.trial === 0 && run.floor >= 2 && gift?.kind === 'item' && run.items.length < 2) {
    const info = ITEMS[gift.id]
    const most = HAND_TYPES.reduce((a, b) => (run.stats.hands[b] > run.stats.hands[a] ? b : a))
    if (info.hand === most) return { type: 'skip' }
  }
  return { type: 'fight' }
}

/**
 * The bot's next move. On a won run it goes on (`endless`); on a lost run
 * there is nothing to do, and the move it returns is refused.
 */
export function botAction(run: Run): RunAction {
  switch (run.stage) {
    case 'map':
      return mapMove(run)
    case 'trial':
      return trialMove(run)
    case 'cashout':
      return { type: 'collect' }
    case 'shop':
      return itemMove(run) ?? shopMove(run)
    case 'won':
      return { type: 'endless' }
    case 'lost':
      return { type: 'fight' }
  }
}
