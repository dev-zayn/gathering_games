// Scoring a play, counted by hand: the hand's base at its level, each scoring
// card's value, finishes, every seal (and the order they speak in), the echo,
// the keepers' silenced cards, the sleeping seal, Nergal's levels.

import { describe, expect, test } from 'bun:test'
import { preview, rollInt, scorePlay } from '../shared/run'
import type { Card, SealId } from '../shared/run'
import { card, trialRun } from './run-helpers'
import type { TrialSetup } from './run-helpers'

// A pair of kings (sun, moon) and three low kickers: 12 + 10 + 10 = 32 points × 2.
const KS = card(1, 13, 'sun')
const KM = card(2, 13, 'moon')
const KICK = [card(3, 2, 'star'), card(4, 7, 'spade'), card(5, 9, 'star')]
const PAIR = [KS, KM, ...KICK]

const score = (cards: Card[], play: number[], o: TrialSetup = {}): number => scorePlay(trialRun(cards, o), play).score

describe('the hand and the cards', () => {
  test('a pair: base plus the scoring cards only', () => {
    const r = scorePlay(trialRun(PAIR), [1, 2, 3, 4, 5])
    expect(r).toMatchObject({ hand: 'pair', level: 1, scoring: [1, 2], points: 32, mult: 2, score: 64, luckUsed: 0, silver: 0 })
    expect(r.steps).toEqual([
      { k: 'hand', hand: 'pair', level: 1, points: 12, mult: 2 },
      { k: 'card', card: 1, add: { points: 10 }, points: 22, mult: 2 },
      { k: 'card', card: 2, add: { points: 10 }, points: 32, mult: 2 },
    ])
  })

  test('a level-3 pair: +12 points and +1 mult per level', () => {
    const run = trialRun(PAIR)
    run.levels.pair = 3
    expect(scorePlay(run, [1, 2])).toMatchObject({ level: 3, points: 56, mult: 4, score: 224 })
  })

  test('a flush, a wheel, a high card, an ace worth 11', () => {
    const flush = [card(1, 2, 'sun'), card(2, 5, 'sun'), card(3, 7, 'sun'), card(4, 9, 'sun'), card(5, 11, 'sun')]
    expect(score(flush, [1, 2, 3, 4, 5])).toBe((40 + 2 + 5 + 7 + 9 + 10) * 4)
    const wheel = [card(1, 14, 'sun'), card(2, 2, 'moon'), card(3, 3, 'star'), card(4, 4, 'spade'), card(5, 5, 'sun')]
    expect(score(wheel, [1, 2, 3, 4, 5])).toBe((36 + 11 + 2 + 3 + 4 + 5) * 4)
    const high = [card(1, 2, 'sun'), card(2, 14, 'moon'), card(3, 9, 'star')]
    expect(scorePlay(trialRun(high), [1, 2, 3])).toMatchObject({ hand: 'high', scoring: [2], score: 17 })
  })

  test('finishes: glazed +4 mult, inscribed +35 points, golden +2 silver; not on a kicker', () => {
    const glazed = [card(1, 13, 'sun', 'glazed'), KM, ...KICK]
    expect(score(glazed, [1, 2])).toBe(32 * 6)
    const inscribed = [card(1, 13, 'sun', 'inscribed'), KM, ...KICK]
    expect(score(inscribed, [1, 2])).toBe(67 * 2)
    const golden = scorePlay(trialRun([card(1, 13, 'sun', 'golden'), KM, ...KICK]), [1, 2])
    expect(golden).toMatchObject({ score: 64, silver: 2 })
    expect(golden.steps[2]).toEqual({ k: 'finish', card: 1, finish: 'golden', add: { silver: 2 }, points: 22, mult: 2 })
    const kicker = [KS, KM, card(3, 2, 'star', 'glazed')]
    expect(score(kicker, [1, 2, 3])).toBe(64)
  })
})

describe('seals', () => {
  const seal = (seals: SealId[], cards: Card[], play: number[], o: TrialSetup = {}): number =>
    score(cards, play, { ...o, seals })

  test('scribe +4 mult, farmer +50 points', () => {
    expect(seal(['scribe'], PAIR, [1, 2])).toBe(32 * 6)
    expect(seal(['farmer'], PAIR, [1, 2])).toBe(82 * 2)
  })

  test.each<[SealId, Card]>([
    ['shamash', card(1, 13, 'sun')],
    ['sin', card(1, 13, 'moon')],
    ['ishtar', card(1, 13, 'star')],
    ['marduk', card(1, 13, 'spade')],
  ])('%s answers its suit: +12 points, +2 mult', (id, k) => {
    const cards = [k, card(2, 13, id === 'shamash' ? 'moon' : 'sun')]
    const r = scorePlay(trialRun(cards, { seals: [id] }), [1, 2])
    expect(r.score).toBe(44 * 4)
    expect(r.steps[2]).toEqual({ k: 'seal', seal: 1, card: 1, add: { points: 12, mult: 2 }, points: 34, mult: 4 })
  })

  test('enkidu: a pair inside +8 mult (a high card: nothing)', () => {
    expect(seal(['enkidu'], PAIR, [1, 2])).toBe(32 * 10)
    expect(seal(['enkidu'], PAIR, [1])).toBe(16)
  })

  test('rivers: two pairs inside, also in a full house', () => {
    const twoPair = [KS, KM, card(3, 12, 'sun'), card(4, 12, 'moon')]
    expect(seal(['rivers'], twoPair, [1, 2, 3, 4])).toBe((24 + 40 + 60) * 8)
    const full = [...twoPair, card(5, 12, 'star')]
    expect(seal(['rivers'], full, [1, 2, 3, 4, 5])).toBe((48 + 50 + 60) * 10)
    expect(seal(['rivers'], PAIR, [1, 2])).toBe(64)
  })

  test('pebbles: each scoring 2–5 +4 mult', () => {
    const threes = [card(1, 3, 'sun'), card(2, 3, 'moon'), card(3, 9, 'star')]
    expect(seal(['pebbles'], threes, [1, 2, 3])).toBe(18 * 10)
  })

  test('priestess: each scoring J, Q or K +25 points', () => {
    expect(seal(['priestess'], PAIR, [1, 2])).toBe(82 * 2)
  })

  test('bricks and palm speak what they have gathered; the palm grows before a 5-card play', () => {
    const run = trialRun(PAIR, { seals: ['bricks', 'palm'] })
    run.seals[0] = { uid: 1, id: 'bricks', grow: 9 }
    run.seals[1] = { uid: 2, id: 'palm', grow: 2 }
    expect(scorePlay(run, [1, 2]).score).toBe(41 * 4)
    expect(scorePlay(run, [1, 2, 3, 4, 5]).score).toBe(41 * 5)
  })

  test('dawn: the trial\'s first play +12 mult', () => {
    expect(seal(['dawn'], PAIR, [1, 2])).toBe(32 * 14)
    expect(seal(['dawn'], PAIR, [1, 2], { played: 1 })).toBe(64)
  })

  test('silent: +2 mult per card left in the hand', () => {
    expect(seal(['silent'], PAIR, [1, 2])).toBe(32 * 8)
    expect(seal(['silent'], PAIR, [1, 2, 3, 4, 5])).toBe(64)
  })

  test('trio, ziggurat, gardens', () => {
    const three = [card(1, 7, 'sun'), card(2, 7, 'moon'), card(3, 7, 'star')]
    expect(seal(['trio'], three, [1, 2, 3])).toBe(53 * 17)
    const straight = [card(1, 5, 'sun'), card(2, 6, 'moon'), card(3, 7, 'star'), card(4, 8, 'spade'), card(5, 9, 'sun')]
    expect(seal(['ziggurat'], straight, [1, 2, 3, 4, 5])).toBe(171 * 12)
    const flush = [card(1, 2, 'sun'), card(2, 5, 'sun'), card(3, 7, 'sun'), card(4, 9, 'sun'), card(5, 11, 'sun')]
    expect(seal(['gardens'], flush, [1, 2, 3, 4, 5])).toBe(73 * 18)
  })

  test('sixty: the scoring values a multiple of 6: ×2', () => {
    const threes = [card(1, 3, 'sun'), card(2, 3, 'moon')]
    expect(seal(['sixty'], threes, [1, 2])).toBe(18 * 4)
    const fours = [card(1, 4, 'sun'), card(2, 4, 'moon')]
    expect(seal(['sixty'], fours, [1, 2])).toBe(20 * 2)
  })

  test('eclipse: a sun and a moon among the scoring cards: ×2', () => {
    expect(seal(['eclipse'], PAIR, [1, 2])).toBe(32 * 4)
    const noMoon = [KS, card(2, 13, 'star')]
    expect(seal(['eclipse'], noMoon, [1, 2])).toBe(64)
  })

  test('knuckles rolls with the run\'s luck: ×3 on a 0', () => {
    const run = trialRun(PAIR, { seals: ['knuckles'] })
    let hit = -1
    let miss = -1
    for (let luck = 0; luck < 50 && (hit < 0 || miss < 0); luck++) {
      if (rollInt(3, run.seed, 'luck', luck) === 0) hit = hit < 0 ? luck : hit
      else miss = miss < 0 ? luck : miss
    }
    run.luck = hit
    expect(scorePlay(run, [1, 2])).toMatchObject({ score: 192, luckUsed: 1 })
    run.luck = miss
    expect(scorePlay(run, [1, 2])).toMatchObject({ score: 64, luckUsed: 1 })
  })

  test('treasury: +1 mult per 3 silver, the golden silver of this play counted', () => {
    expect(seal(['treasury'], PAIR, [1, 2], { silver: 10 })).toBe(32 * 5)
    const golden = [card(1, 13, 'sun', 'golden'), KM]
    expect(seal(['treasury'], golden, [1, 2], { silver: 7 })).toBe(32 * 5)
  })

  test('hammurabi: 5 played and all 5 score: ×3', () => {
    const flush = [card(1, 2, 'sun'), card(2, 5, 'sun'), card(3, 7, 'sun'), card(4, 9, 'sun'), card(5, 11, 'sun')]
    expect(seal(['hammurabi'], flush, [1, 2, 3, 4, 5])).toBe(73 * 12)
    expect(seal(['hammurabi'], PAIR, [1, 2, 3, 4, 5])).toBe(64)
  })

  test('gilgamesh ×(1.5 + grow), nebuchadnezzar ×1.5 per Q or K, tiamat ×3', () => {
    expect(seal(['gilgamesh'], PAIR, [1, 2])).toBe(32 * 3)
    const run = trialRun(PAIR, { seals: ['gilgamesh'] })
    run.seals[0] = { uid: 1, id: 'gilgamesh', grow: 0.5 }
    expect(scorePlay(run, [1, 2]).score).toBe(32 * 4)
    expect(seal(['nebuchadnezzar'], PAIR, [1, 2])).toBe(Math.floor(32 * 4.5))
    expect(seal(['tiamat'], PAIR, [1, 2])).toBe(32 * 6)
  })

  test('epic: the trial\'s last play ×3', () => {
    expect(seal(['epic'], PAIR, [1, 2], { plays: 1 })).toBe(32 * 6)
    expect(seal(['epic'], PAIR, [1, 2], { plays: 2 })).toBe(64)
  })

  test('the order on the string matters: + before × is worth more', () => {
    expect(seal(['scribe', 'tiamat'], PAIR, [1, 2])).toBe(32 * 18)
    expect(seal(['tiamat', 'scribe'], PAIR, [1, 2])).toBe(32 * 10)
  })

  test('the seals that do not score say nothing', () => {
    const quiet: SealId[] = ['merchant', 'caravan', 'bag', 'porter', 'lamassu']
    const r = scorePlay(trialRun(PAIR, { seals: quiet }), [1, 2])
    expect(r.score).toBe(64)
    expect(r.steps.filter((s) => s.k === 'seal')).toEqual([])
  })

  test('echo: the first scoring card scores twice, its finish and seals too', () => {
    const cards = [card(1, 13, 'sun', 'glazed'), KM]
    const r = scorePlay(trialRun(cards, { seals: ['echo', 'shamash'] }), [1, 2])
    // 12 + (10 + 12) × 2 + 10 = 66 points; 2 + (4 + 2) × 2 = 14 mult.
    expect(r).toMatchObject({ points: 66, mult: 14, score: 924 })
    expect(r.steps.map((s) => s.k)).toEqual(['hand', 'card', 'finish', 'seal', 'card', 'finish', 'seal', 'card'])
    expect(r.steps[4]).toMatchObject({ k: 'card', card: 1, again: true })
  })
})

describe('curses', () => {
  test('the lion\'s suit is silenced: it makes the hand, scores nothing, no seal answers it', () => {
    const run = trialRun(PAIR, { keeper: 'lion', seals: ['shamash', 'echo'] })
    run.silencedSuit = 'sun'
    const r = scorePlay(run, [1, 2])
    expect(r.hand).toBe('pair')
    expect(r.steps[1]).toEqual({ k: 'card', card: 1, silenced: true, add: {}, points: 12, mult: 2 })
    // The echo goes to the first card that is not silenced: the king of moons.
    expect(r.steps.slice(2).map((s) => s.k === 'card' && s.card)).toEqual([2, 2])
    expect(r.score).toBe(32 * 2)
  })

  test('the dragon silences J, Q and K; hammurabi and sixty count only what scores', () => {
    expect(score(PAIR, [1, 2], { keeper: 'dragon' })).toBe(24)
    const flush = [card(1, 13, 'sun'), card(2, 5, 'sun'), card(3, 7, 'sun'), card(4, 9, 'sun'), card(5, 2, 'sun')]
    expect(score(flush, [1, 2, 3, 4, 5], { keeper: 'dragon', seals: ['hammurabi'] })).toBe((40 + 23) * 4)
  })

  test('a sleeping seal does nothing', () => {
    const run = trialRun(PAIR, { keeper: 'lamashtu', seals: ['scribe', 'farmer'] })
    run.asleep = 1
    expect(scorePlay(run, [1, 2]).score).toBe(82 * 2)
  })

  test('nergal: every hand counts at level 1', () => {
    const run = trialRun(PAIR, { keeper: 'nergal' })
    run.levels.pair = 4
    expect(scorePlay(run, [1, 2])).toMatchObject({ level: 1, score: 64 })
    expect(preview(run, [1, 2])).toEqual({ hand: 'pair', level: 1, points: 12, mult: 2 })
  })
})

describe('preview', () => {
  test('the hand\'s base at its level, nothing for no cards', () => {
    const run = trialRun(PAIR)
    run.levels.pair = 2
    expect(preview(run, [1, 2, 3])).toEqual({ hand: 'pair', level: 2, points: 24, mult: 3 })
    expect(preview(run, [])).toBeNull()
    expect(preview(run, [999])).toBeNull()
  })
})
