// Between trials: the map (its target, its gift, its numbers), slipping past
// a trial, the cashout, the bazaar's goods, buying, rerolling, and the road on.
// Each move works on the run `act` already copied; it returns an error or null.

import { ITEMS, OMEN_IDS, TABLET_IDS } from './data/items'
import { KEEPER_IDS } from './data/keepers'
import { SEALS, SEAL_IDS } from './data/seals'
import { targetOf } from './data/gates'
import { MAX_ITEMS, MAX_SEALS, keeperOf, rerollCostOf, setupOf } from './derived'
import { ERRORS } from './parse'
import { pickFrom, pickWeighted, streamOf } from './rng'
import type { Gift, Good, Rarity, Run, RunEvent, SealId } from './types'

/** What slipping past the trial ahead gives: 50% +6 silver, 25% a tablet, 25% an omen. */
export function giftOf(run: Run): Gift | null {
  if (run.trial === 2) return null
  const next = streamOf(run.seed, 'gift', run.gate, run.trial)
  const roll = next()
  if (roll < 0.5) return { kind: 'silver', amount: 6 }
  return { kind: 'item', id: pickFrom(next, roll < 0.75 ? TABLET_IDS : OMEN_IDS) }
}

/** The map of the trial at `gate`/`trial`: its target, its gift, its numbers; the last trial's leftovers gone. */
export function enterMap(run: Run): void {
  run.stage = 'map'
  run.hand = []
  run.draw = []
  run.spent = []
  run.total = 0
  run.played = 0
  run.silencedSuit = null
  run.asleep = null
  run.bazaar = null
  run.rewards = null
  run.target = targetOf(run.gate, run.trial, keeperOf(run))
  run.gift = giftOf(run)
  const s = setupOf(run, null)
  run.handSize = s.handSize
  run.plays = s.plays
  run.discards = s.discards
}

/** On to the next trial, or the next gate's first; a gate past the drawn keepers draws one. */
function advance(run: Run): void {
  if (run.trial === 2) {
    run.gate += 1
    run.trial = 0
  } else {
    run.trial = run.trial === 0 ? 1 : 2
  }
  while (run.keepers.length < run.gate) {
    const gate = run.keepers.length + 1
    run.keepers.push(pickFrom(streamOf(run.seed, 'keeper', gate), KEEPER_IDS))
  }
  enterMap(run)
}

const RARITY: readonly (readonly [Rarity, number])[] = [
  ['common', 70],
  ['uncommon', 25],
  ['rare', 5],
]

/** A seal for a stall: by rarity, never one owned or already on offer. */
function pickSeal(next: () => number, taken: ReadonlySet<SealId>): SealId {
  const left = (r: Rarity): SealId[] => SEAL_IDS.filter((id) => SEALS[id].rarity === r && !taken.has(id))
  const rarity = pickWeighted(
    next,
    RARITY.filter(([r]) => left(r).length > 0),
  )
  return pickFrom(next, left(rarity))
}

/** Two stalls' goods: a seal 60%, a tablet 25%, an omen 15%. */
function goodsOf(run: Run, rerolls: number): Good[] {
  const next = streamOf(run.seed, 'bazaar', run.gate, run.trial, rerolls)
  const taken = new Set(run.seals.map((s) => s.id))
  const goods: Good[] = []
  for (let i = 0; i < 2; i++) {
    const kind = pickWeighted(next, [
      ['seal', 60],
      ['tablet', 25],
      ['omen', 15],
    ] as const)
    if (kind === 'seal') {
      const id = pickSeal(next, taken)
      taken.add(id)
      goods.push({ kind: 'seal', id, price: SEALS[id].price })
    } else {
      // Never the same item in both stalls.
      const offered = new Set(goods.map((g) => g.id))
      const id = pickFrom(next, (kind === 'tablet' ? TABLET_IDS : OMEN_IDS).filter((x) => !offered.has(x)))
      goods.push({ kind: 'item', id, price: ITEMS[id].price })
    }
  }
  return goods
}

function openBazaar(run: Run): void {
  run.stage = 'bazaar'
  run.bazaar = { goods: goodsOf(run, 0), rerolls: 0 }
}

export function skip(run: Run, events: RunEvent[]): string | null {
  if (run.stage !== 'map') return ERRORS.stage
  if (run.trial === 2) return ERRORS.keeper
  let gift = run.gift ?? giftOf(run)
  if (gift === null) return ERRORS.nothing
  if (gift.kind === 'item' && run.items.length >= MAX_ITEMS) gift = { kind: 'silver', amount: 3 }
  if (gift.kind === 'silver') run.silver += gift.amount
  else run.items.push({ uid: run.nextUid++, id: gift.id })
  events.push({ k: 'skip', gift })
  advance(run)
  return null
}

export function collect(run: Run, events: RunEvent[]): string | null {
  if (run.stage !== 'cashout' || run.rewards === null) return ERRORS.stage
  run.silver += run.rewards.total
  run.rewards = null
  run.hand = []
  run.draw = []
  run.spent = []
  run.silencedSuit = null
  run.asleep = null
  if (run.trial === 2 && run.gate === run.gates) {
    run.stage = 'won'
    events.push({ k: 'won' })
  } else {
    openBazaar(run)
  }
  return null
}

export function leave(run: Run): string | null {
  if (run.stage !== 'bazaar') return ERRORS.stage
  advance(run)
  return null
}

export function endless(run: Run): string | null {
  if (run.stage !== 'won') return ERRORS.stage
  openBazaar(run)
  return null
}

export function buy(run: Run, stall: number, events: RunEvent[]): string | null {
  if (run.stage !== 'bazaar' || run.bazaar === null) return ERRORS.stage
  const good = run.bazaar.goods[stall]
  if (!good) return ERRORS.nothing
  if (good.price > run.silver) return ERRORS.silver
  if (good.kind === 'seal') {
    if (run.seals.length >= MAX_SEALS) return ERRORS.sealRoom
    if (run.seals.some((s) => s.id === good.id)) return ERRORS.nothing
    run.seals.push({ uid: run.nextUid++, id: good.id, grow: 0 })
  } else {
    if (run.items.length >= MAX_ITEMS) return ERRORS.room
    run.items.push({ uid: run.nextUid++, id: good.id })
  }
  run.silver -= good.price
  run.bazaar.goods[stall] = null
  events.push({ k: 'buy', good })
  return null
}

export function reroll(run: Run, events: RunEvent[]): string | null {
  if (run.stage !== 'bazaar' || run.bazaar === null) return ERRORS.stage
  const cost = rerollCostOf(run)
  if (cost > run.silver) return ERRORS.silver
  run.silver -= cost
  run.bazaar.rerolls += 1
  run.bazaar.goods = goodsOf(run, run.bazaar.rerolls)
  events.push({ k: 'reroll' })
  return null
}
