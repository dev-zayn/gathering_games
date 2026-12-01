// Every keeper's curse, reached the real way (two guards slipped past, then the
// fight), and the "always" seals that set a trial's numbers when it starts.

import { describe, expect, test } from 'bun:test'
import { ERRORS, SUITS, act, cardOf, isSilenced, keeperText, newRun, setupOf } from '../shared/run'
import type { KeeperId, Run, SealId } from '../shared/run'
import { refusal, step } from './run-helpers'

/** Gate 1's keeper made `keeper`, both guards slipped past, the keeper's trial dealt. */
function keeperTrial(keeper: KeeperId, seals: SealId[] = [], seed = 5): Run {
  let run = newRun({ seed })
  run.keepers[0] = keeper
  run = step(run, { type: 'skip' }).run
  run = step(run, { type: 'skip' }).run
  run.seals = seals.map((id, i) => ({ uid: 100 + i, id, grow: 0 }))
  return step(run, { type: 'fight' }).run
}

describe('keepers', () => {
  test('the lion silences a suit drawn when the trial starts', () => {
    const run = keeperTrial('lion')
    expect(run.silencedSuit).not.toBeNull()
    expect(run.silencedSuit !== null && SUITS.includes(run.silencedSuit)).toBe(true)
    for (const id of run.hand) {
      const c = cardOf(run, id)
      if (c) expect(isSilenced(run, c)).toBe(c.suit === run.silencedSuit)
    }
    expect(keeperText('lion', 'sun')).toBe('ورق الشمس ساكت')
    // The curse is over with the trial.
    expect(step(newRun({ seed: 5 }), { type: 'fight' }).run.silencedSuit).toBeNull()
  })

  test('the dragon silences J, Q and K', () => {
    const run = keeperTrial('dragon')
    expect(isSilenced(run, { id: 0, rank: 12, suit: 'sun', finish: null })).toBe(true)
    expect(isSilenced(run, { id: 0, rank: 14, suit: 'sun', finish: null })).toBe(false)
    expect(isSilenced(run, { id: 0, rank: 10, suit: 'sun', finish: null })).toBe(false)
  })

  test('the bull takes a play, the scorpion every discard, Humbaba two cards', () => {
    expect(keeperTrial('bull').plays).toBe(3)
    const scorpion = keeperTrial('scorpion', ['porter'])
    expect(scorpion.discards).toBe(0)
    expect(refusal(act(scorpion, { type: 'discard', cards: [scorpion.hand[0]] }))).toBe(ERRORS.noDiscards)
    const humbaba = keeperTrial('humbaba')
    expect(humbaba.hand).toHaveLength(7)
    expect(humbaba.handSize).toBe(7)
  })

  test('Anzu asks three times the base; the others twice', () => {
    expect(keeperTrial('anzu').target).toBe(750)
    expect(keeperTrial('bull').target).toBe(500)
  })

  test('Ereshkigal: every play is exactly 5 cards (throws are free)', () => {
    const run = keeperTrial('ereshkigal')
    expect(refusal(act(run, { type: 'play', cards: run.hand.slice(0, 2) }))).toBe(ERRORS.five)
    expect(step(run, { type: 'discard', cards: run.hand.slice(0, 2) }).run.discards).toBe(2)
    expect(step(run, { type: 'play', cards: run.hand.slice(0, 5) }).run.plays).toBe(3)
  })

  test('Pazuzu blows one card of the hand away after each play\'s draw', () => {
    const run = keeperTrial('pazuzu')
    const { run: next, events } = step(run, { type: 'play', cards: run.hand.slice(0, 1) })
    expect(events.map((e) => e.k)).toEqual(['play', 'draw', 'blown'])
    const blown = events[2]
    if (blown?.k !== 'blown') throw new Error('no wind')
    expect(blown.cards).toHaveLength(1)
    expect(next.hand).toHaveLength(7)
    expect(next.spent).toEqual([...run.hand.slice(0, 1), ...blown.cards])
    expect(next.luck).toBe(run.luck + 1)
  })

  test('Nergal: every hand counts at level 1', () => {
    const run = keeperTrial('nergal')
    run.levels.high = 5
    run.levels.pair = 5
    const { events } = step(run, { type: 'play', cards: run.hand.slice(0, 1) })
    expect(events[0]).toMatchObject({ k: 'play', hand: 'high', level: 1 })
  })

  test('Lamashtu puts one owned seal to sleep, and with none there is no curse', () => {
    const run = keeperTrial('lamashtu', ['scribe', 'farmer', 'bag'])
    expect([100, 101, 102]).toContain(run.asleep ?? -1)
    expect(keeperTrial('lamashtu').asleep).toBeNull()
    // A sleeping bag gives no card.
    const sleepy = keeperTrial('lamashtu', ['bag'])
    expect(sleepy.asleep).toBe(100)
    expect(sleepy.handSize).toBe(8)
  })

  test('a curse holds for its keeper\'s trial only', () => {
    const run = newRun({ seed: 5 })
    run.keepers[0] = 'bull'
    expect(step(run, { type: 'fight' }).run.plays).toBe(4)
  })
})

describe('the "always" seals', () => {
  test('bag, porter, lamassu and tiamat set the trial\'s numbers when it starts', () => {
    const run = newRun({ seed: 5 })
    run.seals = (['bag', 'porter', 'lamassu'] as const).map((id, i) => ({ uid: i + 1, id, grow: 0 }))
    expect(step(run, { type: 'fight' }).run).toMatchObject({ handSize: 9, discards: 4, plays: 5 })
    run.seals = [{ uid: 1, id: 'tiamat', grow: 0 }]
    expect(step(run, { type: 'fight' }).run).toMatchObject({ handSize: 8, discards: 2, plays: 4 })
  })

  test('never below hand 1, plays 1, discards 0', () => {
    const run = keeperTrial('bull')
    run.seals = [{ uid: 1, id: 'tiamat', grow: 0 }]
    run.trial = 2
    expect(setupOf(run, null)).toEqual({ handSize: 8, plays: 3, discards: 2 })
    run.keepers[0] = 'scorpion'
    expect(setupOf(run, null).discards).toBe(0)
  })

  test('sold mid-trial, a seal changes the numbers only from the next trial', () => {
    const start = newRun({ seed: 5 })
    start.seals = [{ uid: 1, id: 'bag', grow: 0 }]
    let run = step(start, { type: 'fight' }).run
    run = step(run, { type: 'sell', uid: 1 }).run
    expect(run.handSize).toBe(9)
    run = step(run, { type: 'play', cards: run.hand.slice(0, 3) }).run
    expect(run.hand).toHaveLength(9)
  })
})
