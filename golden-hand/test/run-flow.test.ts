// A run's start and its trials: the first map, a trial played, thrown, lost
// and beaten; and the promises `act` keeps (seeded, pure, JSON-safe, refusals
// change nothing). The road between trials is in run-road.test.ts.

import { describe, expect, test } from 'bun:test'
import { ERRORS, act, botAction, floorName, giftOf, newRun, targetOf, tidy } from '../shared/run'
import type { Run, RunEvent } from '../shared/run'
import { card, refusal, step, trialRun } from './run-helpers'

const PAIR = [card(1, 13, 'heart'), card(2, 13, 'diamond'), card(3, 2, 'club'), card(4, 7, 'spade'), card(5, 9, 'club')]
const kinds = (events: RunEvent[]): string[] => events.map((e) => e.k)

describe('newRun', () => {
  test('the first map', () => {
    const run = newRun({ seed: 42 })
    expect(run).toMatchObject({
      seed: 42, floors: 8, floor: 1, trial: 0, stage: 'map', money: 4, total: 0, target: 250,
      handSize: 8, plays: 4, discards: 3, played: 0, hand: [], draw: [], spent: [], charms: [], items: [],
      shop: null, rewards: null, silencedSuit: null, asleep: null, nextCardId: 53, luck: 0, dealersBeaten: 0,
    })
    expect(Object.values(run.levels)).toEqual(Array<number>(10).fill(1))
    expect(Object.values(run.stats.hands)).toEqual(Array<number>(10).fill(0))
    expect(run.dealers).toHaveLength(8)
    expect(new Set(run.dealers).size).toBe(8)
    expect(run.gift).not.toBeNull()
    expect(run.gift).toEqual(giftOf(run))
  })

  test('the 52 cards: suits sun, moon, star, spade; 2 → A in each', () => {
    const { deck } = newRun({ seed: 1 })
    expect(deck.map((c) => c.id)).toEqual(Array.from({ length: 52 }, (_, i) => i + 1))
    expect(deck[0]).toEqual({ id: 1, rank: 2, suit: 'heart', finish: null })
    expect(deck[12]).toEqual({ id: 13, rank: 14, suit: 'heart', finish: null })
    expect(deck[13]).toEqual({ id: 14, rank: 2, suit: 'diamond', finish: null })
    expect(deck[51]).toEqual({ id: 52, rank: 14, suit: 'spade', finish: null })
  })

  test('seeded: the same seed draws the same dealers, another seed others', () => {
    expect(newRun({ seed: 5 }).dealers).toEqual(newRun({ seed: 5 }).dealers)
    const all = new Set(Array.from({ length: 20 }, (_, s) => newRun({ seed: s }).dealers.join()))
    expect(all.size).toBeGreaterThan(15)
  })

  test('targets: the floors, the trials, the tycoon, the tidy rounding, past the eighth', () => {
    expect([0, 1, 2].map((t) => targetOf(1, t as 0 | 1 | 2, 'conductor'))).toEqual([250, 380, 500])
    expect(targetOf(1, 2, 'tycoon')).toBe(750)
    expect([0, 1, 2].map((t) => targetOf(4, t as 0 | 1 | 2, 'conductor'))).toEqual([4500, 6750, 9000])
    expect(targetOf(8, 2, 'tycoon')).toBe(155000)
    expect(targetOf(9, 0, null)).toBe(88500)
    expect([994, 996, 1024, 1026, 9970, 99700, 101000].map(tidy)).toEqual([990, 1000, 1000, 1050, 9950, 99500, 100000])
    expect(floorName(1)).toBe('الردهة')
    expect(floorName(8)).toBe('الطابق الذهبي')
    expect(floorName(9)).toBe('الطابق 9')
  })
})

describe('a trial', () => {
  test('fight deals the hand from the seeded shuffle', () => {
    const { run, events } = step(newRun({ seed: 3 }), { type: 'fight' })
    expect(run).toMatchObject({ stage: 'trial', plays: 4, discards: 3, handSize: 8, gift: null })
    expect(run.hand).toHaveLength(8)
    expect(run.draw).toHaveLength(44)
    expect(events).toEqual([{ k: 'deal', cards: run.hand }])
    expect(step(newRun({ seed: 3 }), { type: 'fight' }).run.hand).toEqual(run.hand)
    expect(step(newRun({ seed: 4 }), { type: 'fight' }).run.hand).not.toEqual(run.hand)
  })

  test('play: scored, spent, refilled', () => {
    const start = step(newRun({ seed: 3 }), { type: 'fight' }).run
    const cards = start.hand.slice(0, 2)
    const { run, events } = step(start, { type: 'play', cards })
    expect(kinds(events)).toEqual(['play', 'draw'])
    const played = events[0]
    if (played?.k !== 'play') throw new Error('no play')
    expect(run).toMatchObject({ plays: 3, played: 1, total: played.score, spent: cards })
    expect(played.total).toBe(played.score)
    expect(run.hand).toHaveLength(8)
    expect(events[1]).toEqual({ k: 'draw', cards: start.draw.slice(0, 2) })
    expect(run.stats.points).toBe(played.score)
    expect(run.stats.hands[played.hand]).toBe(1)
  })

  test('discard: spent and refilled; the caravan pays, the bricks grow', () => {
    const start = trialRun(PAIR, { charms: ['tip', 'fireplace'], draw: [card(6, 5, 'heart'), card(7, 6, 'heart')] })
    const { run, events } = step(start, { type: 'discard', cards: [3, 4] })
    expect(events).toEqual([
      { k: 'discard', cards: [3, 4], money: 1 },
      { k: 'grow', charm: 2, grow: 6 },
      { k: 'draw', cards: [6, 7] },
    ])
    expect(run).toMatchObject({ discards: 2, money: 1, hand: [1, 2, 5, 6, 7], spent: [3, 4] })
    expect(run.charms[1]?.grow).toBe(6)
  })

  test('order rearranges the hand; the same cards only', () => {
    const start = trialRun(PAIR)
    expect(step(start, { type: 'order', hand: [5, 4, 3, 2, 1] }).run.hand).toEqual([5, 4, 3, 2, 1])
    expect(refusal(act(start, { type: 'order', hand: [5, 4, 3, 2] }))).toBe(ERRORS.nothing)
    expect(refusal(act(start, { type: 'order', hand: [1, 1, 3, 4, 5] }))).toBe(ERRORS.nothing)
  })

  test('the refusals of a play and a throw', () => {
    const start = trialRun(PAIR, { discards: 0 })
    expect(refusal(act(start, { type: 'play', cards: [] }))).toBe(ERRORS.pick)
    expect(refusal(act(start, { type: 'play', cards: [1, 2, 3, 4, 5, 1] }))).toBe(ERRORS.pick)
    expect(refusal(act(start, { type: 'play', cards: [1, 1] }))).toBe(ERRORS.pick)
    expect(refusal(act(start, { type: 'play', cards: [1, 99] }))).toBe(ERRORS.notInHand)
    expect(refusal(act(start, { type: 'discard', cards: [1] }))).toBe(ERRORS.noDiscards)
    expect(refusal(act(newRun({ seed: 1 }), { type: 'play', cards: [1] }))).toBe(ERRORS.stage)
  })

  test('the draw pile can run dry: the hand stays smaller', () => {
    const { run, events } = step(trialRun(PAIR, { draw: [card(6, 5, 'heart')] }), { type: 'play', cards: [1, 2] })
    expect(run.hand).toEqual([3, 4, 5, 6])
    expect(kinds(events)).toEqual(['play', 'draw'])
  })

  test('no plays left short of the target: lost', () => {
    const { run, events } = step(trialRun(PAIR, { plays: 1 }), { type: 'play', cards: [1, 2] })
    expect(kinds(events)).toEqual(['play', 'lost'])
    expect(run.stage).toBe('lost')
  })

  test('the target reached: beaten, with plays left, interest up to 4, the merchant', () => {
    const won = (money: number, charms: ('wallet' | 'watch')[] = []) =>
      step(trialRun(PAIR, { target: 50, money, charms }), { type: 'play', cards: [1, 2] })
    const { run, events } = won(9)
    const rewards = { trial: 3, plays: 3, interest: 1, charms: 0, total: 7 }
    expect(events.at(-1)).toEqual({ k: 'cleared', rewards })
    expect(run).toMatchObject({ stage: 'cashout', rewards, stats: { cleared: 1 } })
    expect(won(23).run.rewards).toMatchObject({ interest: 4 })
    expect(won(100).run.rewards).toMatchObject({ interest: 4, total: 10 })
    expect(won(0, ['wallet']).run.rewards).toMatchObject({ charms: 4, total: 10 })
  })

  test('a play\'s events in order: play, grow, draw, blown, cleared, the gilgamesh grows', () => {
    const start = trialRun(PAIR, { dealer: 'magician', charms: ['orchid', 'eagle'], target: 50, draw: [card(9, 4, 'heart')] })
    const { run, events } = step(start, { type: 'play', cards: [1, 2, 3, 4, 5] })
    expect(kinds(events)).toEqual(['play', 'grow', 'draw', 'blown', 'cleared', 'grow'])
    expect(events[1]).toEqual({ k: 'grow', charm: 1, grow: 1 })
    expect(events[5]).toEqual({ k: 'grow', charm: 2, grow: 0.5 })
    expect(run).toMatchObject({ dealersBeaten: 1, hand: [], rewards: { trial: 5 } })
  })
})

describe('what act promises', () => {
  const playOut = (seed: number, upTo = 10000): { run: Run; events: RunEvent[][] } => {
    let run = newRun({ seed })
    const events: RunEvent[][] = []
    for (let i = 0; i < upTo && run.stage !== 'won' && run.stage !== 'lost'; i++) {
      const r = step(run, botAction(run))
      run = r.run
      events.push(r.events)
    }
    return { run, events }
  }

  test('seeded: the same seed and the same moves give the same run', () => {
    expect(playOut(17)).toEqual(playOut(17))
    expect(playOut(17).run).not.toEqual(playOut(18).run)
  })

  test('the run given is never changed', () => {
    let run = newRun({ seed: 23 })
    for (let i = 0; i < 400 && run.stage !== 'lost' && run.stage !== 'won'; i++) {
      const before = JSON.stringify(run)
      const r = act(run, botAction(run))
      expect(JSON.stringify(run)).toBe(before)
      if ('error' in r) throw new Error(r.error)
      run = r.run
    }
  })

  test('a refusal is only an error, and changes nothing', () => {
    const run = trialRun(PAIR, { discards: 0 })
    const before = JSON.stringify(run)
    for (const bad of [
      null, 'play', 42, [], {}, { type: 'nope' }, { type: 'play', cards: 'x' }, { type: 'play', cards: [1.5] },
      { type: 'buy' }, { type: 'use' }, { type: 'sell', uid: '1' }, { type: 'discard', cards: [1] },
      { type: 'collect' }, { type: 'leave' }, { type: 'reroll' }, { type: 'endless' }, { type: 'skip' },
    ]) {
      const r = act(run, bad)
      expect(Object.keys(r)).toEqual(['error'])
      expect(JSON.stringify(run)).toBe(before)
    }
    expect(refusal(act(run, { type: 'nope' }))).toBe(ERRORS.nothing)
  })

  test('the run survives JSON, mid-road, and plays on the same', () => {
    const mid = playOut(29, 60).run
    const copy = JSON.parse(JSON.stringify(mid)) as Run
    expect(copy).toStrictEqual(mid)
    let a = mid
    let b = copy
    for (let i = 0; i < 200 && a.stage !== 'won' && a.stage !== 'lost'; i++) {
      a = step(a, botAction(a)).run
      b = step(b, botAction(b)).run
    }
    expect(b).toStrictEqual(a)
  })
})
