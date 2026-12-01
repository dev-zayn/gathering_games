// The road between trials: the cashout, the bazaar (buying, rerolling,
// selling, arranging), leaving, slipping past a guard, the end and the endless
// road.

import { describe, expect, test } from 'bun:test'
import { ERRORS, act, canSkip, giftOf, newRun, rerollCostOf, sellPriceOf } from '../shared/run'
import type { Run } from '../shared/run'
import { card, refusal, step, trialRun } from './run-helpers'

const PAIR = [card(1, 13, 'sun'), card(2, 13, 'moon'), card(3, 2, 'star'), card(4, 7, 'spade'), card(5, 9, 'star')]

/** A run in the bazaar with these goods and silver. */
function bazaarRun(silver: number): Run {
  const run = trialRun(PAIR, { silver })
  run.stage = 'bazaar'
  run.hand = []
  run.bazaar = {
    goods: [
      { kind: 'seal', id: 'scribe', price: 4 },
      { kind: 'item', id: 'tablet:pair', price: 3 },
    ],
    rerolls: 0,
  }
  return run
}

describe('cashout, bazaar, the road on', () => {
  test('collect: the silver, then the bazaar\'s two stalls', () => {
    const cashout = step(trialRun(PAIR, { target: 50, silver: 9 }), { type: 'play', cards: [1, 2] }).run
    const { run, events } = step(cashout, { type: 'collect' })
    expect(events).toEqual([])
    expect(run).toMatchObject({ stage: 'bazaar', silver: 16, rewards: null, hand: [], draw: [], spent: [] })
    expect(run.bazaar?.goods.every((g) => g !== null)).toBe(true)
    expect(run.bazaar?.rerolls).toBe(0)
  })

  test('buy: the price paid, the stall emptied, room and silver checked', () => {
    const { run, events } = step(bazaarRun(10), { type: 'buy', stall: 0 })
    expect(events).toEqual([{ k: 'buy', good: { kind: 'seal', id: 'scribe', price: 4 } }])
    expect(run.silver).toBe(6)
    expect(run.seals).toEqual([{ uid: 1, id: 'scribe', grow: 0 }])
    expect(run.bazaar?.goods[0]).toBeNull()
    expect(refusal(act(run, { type: 'buy', stall: 0 }))).toBe(ERRORS.nothing)
    expect(refusal(act(run, { type: 'buy', stall: 7 }))).toBe(ERRORS.nothing)
    expect(refusal(act(bazaarRun(2), { type: 'buy', stall: 0 }))).toBe(ERRORS.silver)
    const full = bazaarRun(50)
    full.seals = (['farmer', 'enkidu', 'trio', 'dawn', 'bag'] as const).map((id, i) => ({ uid: i + 1, id, grow: 0 }))
    full.items = [{ uid: 6, id: 'omen:gold' }, { uid: 7, id: 'omen:clay' }]
    expect(refusal(act(full, { type: 'buy', stall: 0 }))).toBe(ERRORS.sealRoom)
    expect(refusal(act(full, { type: 'buy', stall: 1 }))).toBe(ERRORS.room)
  })

  test('reroll: 4, then 5, then 6; new goods each time', () => {
    let run = bazaarRun(20)
    const seen: string[] = []
    for (const cost of [4, 5, 6]) {
      expect(rerollCostOf(run)).toBe(cost)
      const before = run.silver
      const r = step(run, { type: 'reroll' })
      expect(r.events).toEqual([{ k: 'reroll' }])
      run = r.run
      expect(run.silver).toBe(before - cost)
      seen.push(JSON.stringify(run.bazaar?.goods))
    }
    expect(new Set(seen).size).toBe(3)
    expect(refusal(act(run, { type: 'reroll' }))).toBe(ERRORS.silver)
  })

  test('the bazaar never offers a seal owned or one twice', () => {
    for (let seed = 1; seed <= 40; seed++) {
      let run = bazaarRun(100000)
      run.seed = seed
      run.seals = (['scribe', 'farmer', 'enkidu', 'tiamat'] as const).map((id, i) => ({ uid: i + 1, id, grow: 0 }))
      for (let i = 0; i < 25; i++) {
        run = step(run, { type: 'reroll' }).run
        const seals = (run.bazaar?.goods ?? []).flatMap((g) => (g?.kind === 'seal' ? [g.id] : []))
        expect(new Set(seals).size).toBe(seals.length)
        expect(seals.some((id) => run.seals.some((s) => s.id === id))).toBe(false)
      }
    }
  })

  test('sell: a seal for half its price (at least 1), an item for 1', () => {
    const run = bazaarRun(0)
    run.seals = [{ uid: 1, id: 'gilgamesh', grow: 1 }, { uid: 2, id: 'scribe', grow: 0 }]
    run.items = [{ uid: 3, id: 'omen:gold' }]
    expect([1, 2, 3, 4].map((uid) => sellPriceOf(run, uid))).toEqual([4, 2, 1, null])
    const sold = step(run, { type: 'sell', uid: 1 })
    expect(sold.events).toEqual([{ k: 'sell', uid: 1, silver: 4 }])
    expect(sold.run.seals.map((s) => s.uid)).toEqual([2])
    expect(step(sold.run, { type: 'sell', uid: 3 }).run).toMatchObject({ silver: 5, items: [] })
    expect(refusal(act(run, { type: 'sell', uid: 9 }))).toBe(ERRORS.nothing)
  })

  test('arrange: the same seals in a new order', () => {
    const run = bazaarRun(0)
    run.seals = [{ uid: 1, id: 'tiamat', grow: 0 }, { uid: 2, id: 'scribe', grow: 0 }]
    expect(step(run, { type: 'arrange', seals: [2, 1] }).run.seals.map((s) => s.id)).toEqual(['scribe', 'tiamat'])
    expect(refusal(act(run, { type: 'arrange', seals: [2] }))).toBe(ERRORS.nothing)
  })

  test('leave: on to the next trial\'s map, then the next gate', () => {
    const run = bazaarRun(0)
    const next = step(run, { type: 'leave' }).run
    expect(next).toMatchObject({ stage: 'map', gate: 1, trial: 1, target: 380, bazaar: null })
    expect(next.gift).toEqual(giftOf(next))
    run.trial = 2
    expect(step(run, { type: 'leave' }).run).toMatchObject({ gate: 2, trial: 0, target: 700 })
  })

  test('skip: the gift taken, no rewards, no bazaar; never a keeper', () => {
    const start = newRun({ seed: 11 })
    start.gift = { kind: 'silver', amount: 6 }
    const { run, events } = step(start, { type: 'skip' })
    expect(events).toEqual([{ k: 'skip', gift: { kind: 'silver', amount: 6 } }])
    expect(run).toMatchObject({ stage: 'map', trial: 1, silver: 10, target: 380 })
    run.gift = { kind: 'item', id: 'tablet:flush' }
    const keeper = step(run, { type: 'skip' }).run
    expect(keeper.items).toEqual([{ uid: 1, id: 'tablet:flush' }])
    expect(keeper).toMatchObject({ trial: 2, gift: null })
    expect(canSkip(keeper)).toBe(false)
    expect(refusal(act(keeper, { type: 'skip' }))).toBe(ERRORS.keeper)
  })

  test('an item gift with no room is 3 silver', () => {
    const start = newRun({ seed: 11 })
    start.items = [{ uid: 1, id: 'omen:gold' }, { uid: 2, id: 'omen:clay' }]
    start.gift = { kind: 'item', id: 'tablet:pair' }
    const { run, events } = step(start, { type: 'skip' })
    expect(events).toEqual([{ k: 'skip', gift: { kind: 'silver', amount: 3 } }])
    expect(run.silver).toBe(7)
  })

  test('the last gate\'s keeper beaten: won; a solo run goes on to gate 9', () => {
    const start = trialRun(PAIR, { keeper: 'bull', target: 50 })
    start.gates = 1
    const cashout = step(start, { type: 'play', cards: [1, 2] }).run
    const { run, events } = step(cashout, { type: 'collect' })
    expect(events).toEqual([{ k: 'won' }])
    expect(run.stage).toBe('won')
    expect(refusal(act(run, { type: 'fight' }))).toBe(ERRORS.stage)

    run.gates = 8
    run.gate = 8
    const shop = step(run, { type: 'endless' }).run
    expect(shop.stage).toBe('bazaar')
    const gate9 = step(shop, { type: 'leave' }).run
    expect(gate9).toMatchObject({ gate: 9, trial: 0, stage: 'map', target: 88500 })
    expect(gate9.keepers).toHaveLength(9)
  })
})
