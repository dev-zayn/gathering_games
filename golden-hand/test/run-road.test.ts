// The road between trials: the cashout, the shop (buying, rerolling,
// selling, arranging), leaving, slipping past a guard, the end and the endless
// road.

import { describe, expect, test } from 'bun:test'
import { ERRORS, act, canSkip, giftOf, newRun, rerollCostOf, sellPriceOf } from '../shared/run'
import type { Run } from '../shared/run'
import { card, refusal, step, trialRun } from './run-helpers'

const PAIR = [card(1, 13, 'heart'), card(2, 13, 'diamond'), card(3, 2, 'club'), card(4, 7, 'spade'), card(5, 9, 'club')]

/** A run in the shop with these goods and money. */
function shopRun(money: number): Run {
  const run = trialRun(PAIR, { money })
  run.stage = 'shop'
  run.hand = []
  run.shop = {
    goods: [
      { kind: 'charm', id: 'watch', price: 4 },
      { kind: 'item', id: 'ticket:pair', price: 3 },
    ],
    rerolls: 0,
  }
  return run
}

describe('cashout, shop, the road on', () => {
  test('collect: the money, then the shop\'s two stalls', () => {
    const cashout = step(trialRun(PAIR, { target: 50, money: 9 }), { type: 'play', cards: [1, 2] }).run
    const { run, events } = step(cashout, { type: 'collect' })
    expect(events).toEqual([])
    expect(run).toMatchObject({ stage: 'shop', money: 16, rewards: null, hand: [], draw: [], spent: [] })
    expect(run.shop?.goods.every((g) => g !== null)).toBe(true)
    expect(run.shop?.rerolls).toBe(0)
  })

  test('buy: the price paid, the stall emptied, room and money checked', () => {
    const { run, events } = step(shopRun(10), { type: 'buy', stall: 0 })
    expect(events).toEqual([{ k: 'buy', good: { kind: 'charm', id: 'watch', price: 4 } }])
    expect(run.money).toBe(6)
    expect(run.charms).toEqual([{ uid: 1, id: 'watch', grow: 0 }])
    expect(run.shop?.goods[0]).toBeNull()
    expect(refusal(act(run, { type: 'buy', stall: 0 }))).toBe(ERRORS.nothing)
    expect(refusal(act(run, { type: 'buy', stall: 7 }))).toBe(ERRORS.nothing)
    expect(refusal(act(shopRun(2), { type: 'buy', stall: 0 }))).toBe(ERRORS.money)
    const full = shopRun(50)
    full.charms = (['tophat', 'twins', 'trio', 'bell', 'pocket'] as const).map((id, i) => ({ uid: i + 1, id, grow: 0 }))
    full.items = [{ uid: 6, id: 'trick:gild' }, { uid: 7, id: 'trick:vanish' }]
    expect(refusal(act(full, { type: 'buy', stall: 0 }))).toBe(ERRORS.charmRoom)
    expect(refusal(act(full, { type: 'buy', stall: 1 }))).toBe(ERRORS.room)
  })

  test('reroll: 4, then 5, then 6; new goods each time', () => {
    let run = shopRun(20)
    const seen: string[] = []
    for (const cost of [4, 5, 6]) {
      expect(rerollCostOf(run)).toBe(cost)
      const before = run.money
      const r = step(run, { type: 'reroll' })
      expect(r.events).toEqual([{ k: 'reroll' }])
      run = r.run
      expect(run.money).toBe(before - cost)
      seen.push(JSON.stringify(run.shop?.goods))
    }
    expect(new Set(seen).size).toBe(3)
    expect(refusal(act(run, { type: 'reroll' }))).toBe(ERRORS.money)
  })

  test('the shop never offers a charm owned or one twice', () => {
    for (let seed = 1; seed <= 40; seed++) {
      let run = shopRun(100000)
      run.seed = seed
      run.charms = (['watch', 'tophat', 'twins', 'serpent'] as const).map((id, i) => ({ uid: i + 1, id, grow: 0 }))
      for (let i = 0; i < 25; i++) {
        run = step(run, { type: 'reroll' }).run
        const charms = (run.shop?.goods ?? []).flatMap((g) => (g?.kind === 'charm' ? [g.id] : []))
        expect(new Set(charms).size).toBe(charms.length)
        expect(charms.some((id) => run.charms.some((s) => s.id === id))).toBe(false)
      }
    }
  })

  test('sell: a charm for half its price (at least 1), an item for 1', () => {
    const run = shopRun(0)
    run.charms = [{ uid: 1, id: 'eagle', grow: 1 }, { uid: 2, id: 'watch', grow: 0 }]
    run.items = [{ uid: 3, id: 'trick:gild' }]
    expect([1, 2, 3, 4].map((uid) => sellPriceOf(run, uid))).toEqual([4, 2, 1, null])
    const sold = step(run, { type: 'sell', uid: 1 })
    expect(sold.events).toEqual([{ k: 'sell', uid: 1, money: 4 }])
    expect(sold.run.charms.map((s) => s.uid)).toEqual([2])
    expect(step(sold.run, { type: 'sell', uid: 3 }).run).toMatchObject({ money: 5, items: [] })
    expect(refusal(act(run, { type: 'sell', uid: 9 }))).toBe(ERRORS.nothing)
  })

  test('arrange: the same charms in a new order', () => {
    const run = shopRun(0)
    run.charms = [{ uid: 1, id: 'serpent', grow: 0 }, { uid: 2, id: 'watch', grow: 0 }]
    expect(step(run, { type: 'arrange', charms: [2, 1] }).run.charms.map((s) => s.id)).toEqual(['watch', 'serpent'])
    expect(refusal(act(run, { type: 'arrange', charms: [2] }))).toBe(ERRORS.nothing)
  })

  test('leave: on to the next trial\'s map, then the next floor', () => {
    const run = shopRun(0)
    const next = step(run, { type: 'leave' }).run
    expect(next).toMatchObject({ stage: 'map', floor: 1, trial: 1, target: 380, shop: null })
    expect(next.gift).toEqual(giftOf(next))
    run.trial = 2
    expect(step(run, { type: 'leave' }).run).toMatchObject({ floor: 2, trial: 0, target: 700 })
  })

  test('skip: the gift taken, no rewards, no shop; never a dealer', () => {
    const start = newRun({ seed: 11 })
    start.gift = { kind: 'money', amount: 6 }
    const { run, events } = step(start, { type: 'skip' })
    expect(events).toEqual([{ k: 'skip', gift: { kind: 'money', amount: 6 } }])
    expect(run).toMatchObject({ stage: 'map', trial: 1, money: 10, target: 380 })
    run.gift = { kind: 'item', id: 'ticket:flush' }
    const dealer = step(run, { type: 'skip' }).run
    expect(dealer.items).toEqual([{ uid: 1, id: 'ticket:flush' }])
    expect(dealer).toMatchObject({ trial: 2, gift: null })
    expect(canSkip(dealer)).toBe(false)
    expect(refusal(act(dealer, { type: 'skip' }))).toBe(ERRORS.dealer)
  })

  test('an item gift with no room is 3 money', () => {
    const start = newRun({ seed: 11 })
    start.items = [{ uid: 1, id: 'trick:gild' }, { uid: 2, id: 'trick:vanish' }]
    start.gift = { kind: 'item', id: 'ticket:pair' }
    const { run, events } = step(start, { type: 'skip' })
    expect(events).toEqual([{ k: 'skip', gift: { kind: 'money', amount: 3 } }])
    expect(run.money).toBe(7)
  })

  test('the last floor\'s dealer beaten: won; a solo run goes on to floor 9', () => {
    const start = trialRun(PAIR, { dealer: 'conductor', target: 50 })
    start.floors = 1
    const cashout = step(start, { type: 'play', cards: [1, 2] }).run
    const { run, events } = step(cashout, { type: 'collect' })
    expect(events).toEqual([{ k: 'won' }])
    expect(run.stage).toBe('won')
    expect(refusal(act(run, { type: 'fight' }))).toBe(ERRORS.stage)

    run.floors = 8
    run.floor = 8
    const shop = step(run, { type: 'endless' }).run
    expect(shop.stage).toBe('shop')
    const floor9 = step(shop, { type: 'leave' }).run
    expect(floor9).toMatchObject({ floor: 9, trial: 0, stage: 'map', target: 88500 })
    expect(floor9.dealers).toHaveLength(9)
  })
})
