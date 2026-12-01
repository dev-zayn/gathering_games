// Every dealer's house rule, reached the real way (two tables slipped past, then the
// fight), and the "always" charms that set a trial's numbers when it starts.

import { describe, expect, test } from 'bun:test'
import { ERRORS, SUITS, act, cardOf, isSilenced, dealerText, newRun, setupOf } from '../shared/run'
import type { DealerId, Run, CharmId } from '../shared/run'
import { refusal, step } from './run-helpers'

/** Floor 1's dealer made `dealer`, both tables slipped past, the dealer's trial dealt. */
function dealerTrial(dealer: DealerId, charms: CharmId[] = [], seed = 5): Run {
  let run = newRun({ seed })
  run.dealers[0] = dealer
  run = step(run, { type: 'skip' }).run
  run = step(run, { type: 'skip' }).run
  run.charms = charms.map((id, i) => ({ uid: 100 + i, id, grow: 0 }))
  return step(run, { type: 'fight' }).run
}

describe('dealers', () => {
  test('the baroness silences a suit drawn when the trial starts', () => {
    const run = dealerTrial('baroness')
    expect(run.silencedSuit).not.toBeNull()
    expect(run.silencedSuit !== null && SUITS.includes(run.silencedSuit)).toBe(true)
    for (const id of run.hand) {
      const c = cardOf(run, id)
      if (c) expect(isSilenced(run, c)).toBe(c.suit === run.silencedSuit)
    }
    expect(dealerText('baroness', 'heart')).toBe('أوراق القلب لا تُحتسب')
    // The house rule is over with the trial.
    expect(step(newRun({ seed: 5 }), { type: 'fight' }).run.silencedSuit).toBeNull()
  })

  test('the count silences J, Q and K', () => {
    const run = dealerTrial('count')
    expect(isSilenced(run, { id: 0, rank: 12, suit: 'heart', finish: null })).toBe(true)
    expect(isSilenced(run, { id: 0, rank: 14, suit: 'heart', finish: null })).toBe(false)
    expect(isSilenced(run, { id: 0, rank: 10, suit: 'heart', finish: null })).toBe(false)
  })

  test('the conductor takes a play, the miser every discard, the pickpocket a card', () => {
    expect(dealerTrial('conductor').plays).toBe(3)
    const miser = dealerTrial('miser', ['waiter'])
    expect(miser.discards).toBe(0)
    expect(refusal(act(miser, { type: 'discard', cards: [miser.hand[0]] }))).toBe(ERRORS.noDiscards)
    const pickpocket = dealerTrial('pickpocket')
    expect(pickpocket.hand).toHaveLength(7)
    expect(pickpocket.handSize).toBe(7)
  })

  test('the tycoon asks three times the base; the others twice', () => {
    expect(dealerTrial('tycoon').target).toBe(750)
    expect(dealerTrial('conductor').target).toBe(500)
  })

  test('the dandy: every play is exactly 5 cards (throws are free)', () => {
    const run = dealerTrial('dandy')
    expect(refusal(act(run, { type: 'play', cards: run.hand.slice(0, 2) }))).toBe(ERRORS.five)
    expect(step(run, { type: 'discard', cards: run.hand.slice(0, 2) }).run.discards).toBe(2)
    expect(step(run, { type: 'play', cards: run.hand.slice(0, 5) }).run.plays).toBe(3)
  })

  test('the magician blows one card of the hand away after each play\'s draw', () => {
    const run = dealerTrial('magician')
    const { run: next, events } = step(run, { type: 'play', cards: run.hand.slice(0, 1) })
    expect(events.map((e) => e.k)).toEqual(['play', 'draw', 'blown'])
    const blown = events[2]
    if (blown?.k !== 'blown') throw new Error('no wind')
    expect(blown.cards).toHaveLength(1)
    expect(next.hand).toHaveLength(7)
    expect(next.spent).toEqual([...run.hand.slice(0, 1), ...blown.cards])
    expect(next.luck).toBe(run.luck + 1)
  })

  test('the inspector: every hand counts at level 1', () => {
    const run = dealerTrial('inspector')
    run.levels.high = 5
    run.levels.pair = 5
    const { events } = step(run, { type: 'play', cards: run.hand.slice(0, 1) })
    expect(events[0]).toMatchObject({ k: 'play', hand: 'high', level: 1 })
  })

  test('the hypnotist puts one owned charm to sleep, and with none there is no curse', () => {
    const run = dealerTrial('hypnotist', ['watch', 'tophat', 'pocket'])
    expect([100, 101, 102]).toContain(run.asleep ?? -1)
    expect(dealerTrial('hypnotist').asleep).toBeNull()
    // A sleeping bag gives no card.
    const sleepy = dealerTrial('hypnotist', ['pocket'])
    expect(sleepy.asleep).toBe(100)
    expect(sleepy.handSize).toBe(8)
  })

  test('a house rule holds for its dealer\'s trial only', () => {
    const run = newRun({ seed: 5 })
    run.dealers[0] = 'conductor'
    expect(step(run, { type: 'fight' }).run.plays).toBe(4)
  })
})

describe('the "always" charms', () => {
  test('bag, porter, lamassu and tiamat set the trial\'s numbers when it starts', () => {
    const run = newRun({ seed: 5 })
    run.charms = (['pocket', 'waiter', 'hourglass'] as const).map((id, i) => ({ uid: i + 1, id, grow: 0 }))
    expect(step(run, { type: 'fight' }).run).toMatchObject({ handSize: 9, discards: 4, plays: 5 })
    run.charms = [{ uid: 1, id: 'serpent', grow: 0 }]
    expect(step(run, { type: 'fight' }).run).toMatchObject({ handSize: 8, discards: 2, plays: 4 })
  })

  test('never below hand 1, plays 1, discards 0', () => {
    const run = dealerTrial('conductor')
    run.charms = [{ uid: 1, id: 'serpent', grow: 0 }]
    run.trial = 2
    expect(setupOf(run, null)).toEqual({ handSize: 8, plays: 3, discards: 2 })
    run.dealers[0] = 'miser'
    expect(setupOf(run, null).discards).toBe(0)
  })

  test('sold mid-trial, a charm changes the numbers only from the next trial', () => {
    const start = newRun({ seed: 5 })
    start.charms = [{ uid: 1, id: 'pocket', grow: 0 }]
    let run = step(start, { type: 'fight' }).run
    run = step(run, { type: 'sell', uid: 1 }).run
    expect(run.handSize).toBe(9)
    run = step(run, { type: 'play', cards: run.hand.slice(0, 3) }).run
    expect(run.hand).toHaveLength(9)
  })
})
