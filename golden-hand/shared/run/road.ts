// Between trials: the map (its target, its gift, its numbers), slipping past
// a trial, the cashout, the shop's goods, buying, rerolling, and the road on.
// Each move works on the run `act` already copied; it returns an error or null.

import { ITEMS, TRICK_IDS, TICKET_IDS } from './data/items'
import { DEALER_IDS } from './data/dealers'
import { CHARMS, CHARM_IDS } from './data/charms'
import { targetOf } from './data/floors'
import { MAX_ITEMS, MAX_CHARMS, dealerOf, rerollCostOf, setupOf } from './derived'
import { ERRORS } from './parse'
import { pickFrom, pickWeighted, streamOf } from './rng'
import type { Gift, Good, Rarity, Run, RunEvent, CharmId } from './types'

/** What slipping past the trial ahead gives: 50% +6 money, 25% a ticket, 25% an trick. */
export function giftOf(run: Run): Gift | null {
  if (run.trial === 2) return null
  const next = streamOf(run.seed, 'gift', run.floor, run.trial)
  const roll = next()
  if (roll < 0.5) return { kind: 'money', amount: 6 }
  return { kind: 'item', id: pickFrom(next, roll < 0.75 ? TICKET_IDS : TRICK_IDS) }
}

/** The map of the trial at `floor`/`trial`: its target, its gift, its numbers; the last trial's leftovers gone. */
export function enterMap(run: Run): void {
  run.stage = 'map'
  run.hand = []
  run.draw = []
  run.spent = []
  run.total = 0
  run.played = 0
  run.silencedSuit = null
  run.asleep = null
  run.shop = null
  run.rewards = null
  run.target = targetOf(run.floor, run.trial, dealerOf(run))
  run.gift = giftOf(run)
  const s = setupOf(run, null)
  run.handSize = s.handSize
  run.plays = s.plays
  run.discards = s.discards
}

/** On to the next trial, or the next floor's first; a floor past the drawn dealers draws one. */
function advance(run: Run): void {
  if (run.trial === 2) {
    run.floor += 1
    run.trial = 0
  } else {
    run.trial = run.trial === 0 ? 1 : 2
  }
  while (run.dealers.length < run.floor) {
    const floor = run.dealers.length + 1
    run.dealers.push(pickFrom(streamOf(run.seed, 'dealer', floor), DEALER_IDS))
  }
  enterMap(run)
}

const RARITY: readonly (readonly [Rarity, number])[] = [
  ['common', 70],
  ['uncommon', 25],
  ['rare', 5],
]

/** A charm for a stall: by rarity, never one owned or already on offer. */
function pickCharm(next: () => number, taken: ReadonlySet<CharmId>): CharmId {
  const left = (r: Rarity): CharmId[] => CHARM_IDS.filter((id) => CHARMS[id].rarity === r && !taken.has(id))
  const rarity = pickWeighted(
    next,
    RARITY.filter(([r]) => left(r).length > 0),
  )
  return pickFrom(next, left(rarity))
}

/** Two stalls' goods: a charm 60%, a ticket 25%, an trick 15%. */
function goodsOf(run: Run, rerolls: number): Good[] {
  const next = streamOf(run.seed, 'shop', run.floor, run.trial, rerolls)
  const taken = new Set(run.charms.map((s) => s.id))
  const goods: Good[] = []
  for (let i = 0; i < 2; i++) {
    const kind = pickWeighted(next, [
      ['charm', 60],
      ['ticket', 25],
      ['trick', 15],
    ] as const)
    if (kind === 'charm') {
      const id = pickCharm(next, taken)
      taken.add(id)
      goods.push({ kind: 'charm', id, price: CHARMS[id].price })
    } else {
      // Never the same item in both stalls.
      const offered = new Set(goods.map((g) => g.id))
      const id = pickFrom(next, (kind === 'ticket' ? TICKET_IDS : TRICK_IDS).filter((x) => !offered.has(x)))
      goods.push({ kind: 'item', id, price: ITEMS[id].price })
    }
  }
  return goods
}

function openShop(run: Run): void {
  run.stage = 'shop'
  run.shop = { goods: goodsOf(run, 0), rerolls: 0 }
}

export function skip(run: Run, events: RunEvent[]): string | null {
  if (run.stage !== 'map') return ERRORS.stage
  if (run.trial === 2) return ERRORS.dealer
  let gift = run.gift ?? giftOf(run)
  if (gift === null) return ERRORS.nothing
  if (gift.kind === 'item' && run.items.length >= MAX_ITEMS) gift = { kind: 'money', amount: 3 }
  if (gift.kind === 'money') run.money += gift.amount
  else run.items.push({ uid: run.nextUid++, id: gift.id })
  events.push({ k: 'skip', gift })
  advance(run)
  return null
}

export function collect(run: Run, events: RunEvent[]): string | null {
  if (run.stage !== 'cashout' || run.rewards === null) return ERRORS.stage
  run.money += run.rewards.total
  run.rewards = null
  run.hand = []
  run.draw = []
  run.spent = []
  run.silencedSuit = null
  run.asleep = null
  if (run.trial === 2 && run.floor === run.floors) {
    run.stage = 'won'
    events.push({ k: 'won' })
  } else {
    openShop(run)
  }
  return null
}

export function leave(run: Run): string | null {
  if (run.stage !== 'shop') return ERRORS.stage
  advance(run)
  return null
}

export function endless(run: Run): string | null {
  if (run.stage !== 'won') return ERRORS.stage
  openShop(run)
  return null
}

export function buy(run: Run, stall: number, events: RunEvent[]): string | null {
  if (run.stage !== 'shop' || run.shop === null) return ERRORS.stage
  const good = run.shop.goods[stall]
  if (!good) return ERRORS.nothing
  if (good.price > run.money) return ERRORS.money
  if (good.kind === 'charm') {
    if (run.charms.length >= MAX_CHARMS) return ERRORS.charmRoom
    if (run.charms.some((s) => s.id === good.id)) return ERRORS.nothing
    run.charms.push({ uid: run.nextUid++, id: good.id, grow: 0 })
  } else {
    if (run.items.length >= MAX_ITEMS) return ERRORS.room
    run.items.push({ uid: run.nextUid++, id: good.id })
  }
  run.money -= good.price
  run.shop.goods[stall] = null
  events.push({ k: 'buy', good })
  return null
}

export function reroll(run: Run, events: RunEvent[]): string | null {
  if (run.stage !== 'shop' || run.shop === null) return ERRORS.stage
  const cost = rerollCostOf(run)
  if (cost > run.money) return ERRORS.money
  run.money -= cost
  run.shop.rerolls += 1
  run.shop.goods = goodsOf(run, run.shop.rerolls)
  events.push({ k: 'reroll' })
  return null
}
