// What a player does with what they hold, anywhere on the road: using a ticket
// or an trick, selling, rearranging the charms. RULES.md, "Items" and "Charms".
// Each move works on the run `act` already copied; it returns an error or null.

import { ITEMS } from './data/items'
import { cardOf, sellPriceOf } from './derived'
import { ERRORS, isPermutation } from './parse'
import type { Card, ItemId, Run, RunEvent, Stage, Suit } from './types'

/** Where selling and arranging are allowed: anywhere on the road, not once it has ended. */
const OPEN: readonly Stage[] = ['map', 'trial', 'cashout', 'shop']

const TRICK_SUITS: Partial<Record<ItemId, Suit>> = {
  'trick:heart': 'heart',
  'trick:diamond': 'diamond',
  'trick:club': 'club',
  'trick:spade': 'spade',
}

/** An trick that changes cards: what it does to the chosen ones, or an error. */
function castTrick(run: Run, id: ItemId, cards: Card[], removed: number[]): Card[] | string {
  const suit = TRICK_SUITS[id]
  if (suit !== undefined) {
    for (const c of cards) c.suit = suit
    return cards
  }
  switch (id) {
    case 'trick:rise':
      if (cards.every((c) => c.rank === 14)) return ERRORS.nothing
      for (const c of cards) if (c.rank < 14) c.rank = (c.rank + 1) as Card['rank']
      return cards
    case 'trick:vanish': {
      // Never the whole hand: a trial with nothing in the hand could not go on.
      if (cards.length >= run.hand.length) return ERRORS.nothing
      const gone = cards.map((c) => c.id)
      run.deck = run.deck.filter((c) => !gone.includes(c.id))
      run.hand = run.hand.filter((x) => !gone.includes(x))
      removed.push(...gone)
      return []
    }
    case 'trick:copy': {
      const [card] = cards
      if (!card) return ERRORS.trickCards
      const copy: Card = { ...card, id: run.nextCardId++ }
      run.deck.push(copy)
      run.hand.splice(run.hand.indexOf(card.id) + 1, 0, copy.id)
      return [copy]
    }
    case 'trick:gloss':
    case 'trick:engrave':
    case 'trick:gild': {
      const finish = id === 'trick:gloss' ? 'gloss' : id === 'trick:engrave' ? 'engraved' : 'golden'
      for (const c of cards) c.finish = finish
      return cards
    }
    default:
      return ERRORS.nothing
  }
}

export function castItem(run: Run, uid: number, picked: number[] | undefined, events: RunEvent[]): string | null {
  if (!OPEN.includes(run.stage)) return ERRORS.stage
  const item = run.items.find((i) => i.uid === uid)
  if (!item) return ERRORS.nothing
  const info = ITEMS[item.id]
  const [min, max] = info.cards

  if (max === 0) {
    // A ticket or the treasure: in the shop or in a trial.
    if (run.stage !== 'shop' && run.stage !== 'trial') return ERRORS.stage
    run.items = run.items.filter((i) => i !== item)
    if (info.hand !== undefined) {
      run.levels[info.hand] += 1
      events.push({ k: 'use', item: item.id, cards: [], removed: [], level: { hand: info.hand, to: run.levels[info.hand] } })
    } else {
      run.money += 8
      events.push({ k: 'use', item: item.id, cards: [], removed: [], money: 8 })
    }
    return null
  }

  const ids = picked ?? []
  if (run.stage !== 'trial') return ERRORS.trickCards
  if (ids.length < min || ids.length > max || new Set(ids).size !== ids.length) return ERRORS.trickCards
  if (!ids.every((id) => run.hand.includes(id))) return ERRORS.notInHand
  const cards = ids.map((id) => cardOf(run, id)).filter((c) => c !== null)
  const removed: number[] = []
  const changed = castTrick(run, item.id, cards, removed)
  if (typeof changed === 'string') return changed
  run.items = run.items.filter((i) => i !== item)
  events.push({ k: 'use', item: item.id, cards: changed.map((c) => ({ ...c })), removed })
  return null
}

export function sell(run: Run, uid: number, events: RunEvent[]): string | null {
  if (!OPEN.includes(run.stage)) return ERRORS.stage
  const money = sellPriceOf(run, uid)
  if (money === null) return ERRORS.nothing
  run.charms = run.charms.filter((s) => s.uid !== uid)
  run.items = run.items.filter((i) => i.uid !== uid)
  if (run.asleep === uid) run.asleep = null
  run.money += money
  events.push({ k: 'sell', uid, money })
  return null
}

export function arrange(run: Run, charms: number[]): string | null {
  if (!OPEN.includes(run.stage)) return ERRORS.stage
  const uids = run.charms.map((s) => s.uid)
  if (!isPermutation(uids, charms)) return ERRORS.nothing
  run.charms = charms.map((uid) => run.charms.find((s) => s.uid === uid)).filter((s) => s !== undefined)
  return null
}
