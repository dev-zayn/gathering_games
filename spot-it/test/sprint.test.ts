import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { CARDS, common, symbolsOf } from '@engine/games/spot-it/deck'
import { FREEZE_MS } from '@engine/games/spot-it/rules'
import {
  SPRINT_BOARD,
  SPRINT_CARDS,
  elapsedOf,
  heldOf,
  inBounds,
  newSprint,
  nextOf,
  recordRun,
  tapSprint,
  timeOf,
  type Sprint,
} from '@engine/games/spot-it/sprint'
import { missesLine, seconds } from '@/features/sprint/lib/format'
import { shortBoard } from '@/features/sprint/lib/sprint-board'

// ضد الساعة on a clock of the test's own: the run is pure, so twenty cards
// play out in a loop, every tap stamped where the test says.

const GO = 1_000_000

/** The symbol the hand and the pile share. */
function shared(s: Sprint): number {
  const next = nextOf(s)
  const symbol = next === null ? null : common(heldOf(s), next)
  if (symbol === null) throw new Error('no pile card')
  return symbol
}

/** A symbol on `card` that is not the shared one: a wrong tap. */
const wrongOn = (s: Sprint, card: number) => symbolsOf(card).find((sym) => sym !== shared(s)) ?? -1

describe('ضد الساعة: the run', () => {
  test('a fresh shuffle each run: 21 different cards, the hand first', () => {
    const a = newSprint(GO)
    const b = newSprint(GO)
    for (const s of [a, b]) {
      expect(s.cards).toHaveLength(SPRINT_CARDS + 1)
      expect(new Set(s.cards).size).toBe(SPRINT_CARDS + 1)
      expect(s.cards.every((c) => c >= 0 && c < CARDS.length)).toBe(true)
      expect(heldOf(s)).toBe(s.cards[0] ?? -2)
      expect(nextOf(s)).toBe(s.cards[1] ?? -2)
    }
    // Two deals of 21 out of 57 alike: never, in practice.
    expect(a.cards).not.toEqual(b.cards)
  })

  test('every next card shares exactly one symbol with the one in the hand, and the twentieth ends it', () => {
    let s = newSprint(GO)
    let now = GO
    for (let i = 0; i < SPRINT_CARDS; i++) {
      const next = nextOf(s)
      expect(next).not.toBeNull()
      const both = symbolsOf(heldOf(s)).filter((sym) => symbolsOf(next ?? -1).includes(sym))
      expect(both).toHaveLength(1)
      expect(s.doneAt).toBeNull()
      now += 900
      const r = tapSprint(s, shared(s), now)
      expect(r.outcome).toBe('caught')
      // The pile's card is now the hand's.
      expect(heldOf(r.run)).toBe(next ?? -2)
      s = r.run
    }
    expect(s.taken).toBe(SPRINT_CARDS)
    expect(nextOf(s)).toBeNull()
    expect(s.doneAt).toBe(now)
    expect(timeOf(s)).toBe(SPRINT_CARDS * 900)
    expect(tapSprint(s, 0, now + 10).outcome).toBe('ignored')
  })

  test('the shared symbol counts tapped on either card; a symbol on one card only is wrong', () => {
    const s = newSprint(GO)
    const symbol = shared(s)
    expect(symbolsOf(heldOf(s))).toContain(symbol)
    expect(symbolsOf(nextOf(s) ?? -1)).toContain(symbol)
    expect(tapSprint(s, symbol, GO).outcome).toBe('caught')
    expect(tapSprint(s, wrongOn(s, heldOf(s)), GO).outcome).toBe('missed')
    expect(tapSprint(s, wrongOn(s, nextOf(s) ?? -1), GO).outcome).toBe('missed')
  })

  test('a wrong tap freezes for FREEZE_MS and the clock keeps running', () => {
    const s = newSprint(GO)
    const missed = tapSprint(s, wrongOn(s, heldOf(s)), GO + 500)
    expect(missed.outcome).toBe('missed')
    expect(missed.run.frozenUntil).toBe(GO + 500 + FREEZE_MS)
    expect(missed.run.misses).toBe(1)
    expect(missed.run.taken).toBe(0)
    // Frozen: even the right symbol is not taken.
    const early = tapSprint(missed.run, shared(s), GO + 500 + FREEZE_MS - 1)
    expect(early.outcome).toBe('ignored')
    expect(early.run).toBe(missed.run)
    const thawed = tapSprint(missed.run, shared(s), GO + 500 + FREEZE_MS)
    expect(thawed.outcome).toBe('caught')
    expect(elapsedOf(thawed.run, GO + 500 + FREEZE_MS)).toBe(500 + FREEZE_MS)
  })

  test('nothing counts in the countdown, and the clock reads 0 until the go', () => {
    const s = newSprint(GO)
    expect(tapSprint(s, shared(s), GO - 1).outcome).toBe('ignored')
    expect(tapSprint(s, wrongOn(s, heldOf(s)), GO - 1).run.frozenUntil).toBe(0)
    expect(elapsedOf(s, GO - 2000)).toBe(0)
    expect(elapsedOf(s, GO + 1234)).toBe(1234)
  })

  test('a deal of its own is played as given', () => {
    const deck = CARDS.map((_, i) => i)
    const s = newSprint(GO, deck, 7)
    expect(s.cards).toEqual(deck.slice(0, SPRINT_CARDS + 1))
    expect(s.seed).toBe(7)
    expect(() => newSprint(GO, deck.slice(0, SPRINT_CARDS))).toThrow()
  })
})

describe('ضد الساعة: the record', () => {
  test('the first run is the best; only a strictly faster one beats it', () => {
    const first = recordRun({ best: null }, 30_000)
    expect(first).toEqual({ best: { best: 30_000 }, newBest: true })
    expect(recordRun(first.best, 29_999)).toEqual({ best: { best: 29_999 }, newBest: true })
    expect(recordRun(first.best, 30_000)).toEqual({ best: { best: 30_000 }, newBest: false })
    expect(recordRun(first.best, 41_000)).toEqual({ best: { best: 30_000 }, newBest: false })
    // A clock set back mid-run is no record.
    expect(recordRun(first.best, 0).newBest).toBe(false)
    expect(recordRun({ best: null }, -5).best.best).toBeNull()
  })

  test('the board takes what the manifest declares, and nothing outside it', () => {
    const manifest = JSON.parse(readFileSync(new URL('../public/.well-known/gathering-game.json', import.meta.url), 'utf8')) as {
      scores?: { boards?: unknown[] }
    }
    expect(manifest.scores?.boards).toEqual([SPRINT_BOARD])
    expect(inBounds(SPRINT_BOARD.min - 1)).toBe(false)
    expect(inBounds(SPRINT_BOARD.min)).toBe(true)
    expect(inBounds(SPRINT_BOARD.max)).toBe(true)
    expect(inBounds(SPRINT_BOARD.max + 1)).toBe(false)
    expect(inBounds(12_345.5)).toBe(false)
  })

  test('times in seconds and tenths, cut as a stopwatch cuts', () => {
    expect(seconds(12_345)).toBe('12.3')
    expect(seconds(12_399)).toBe('12.3')
    expect(seconds(8_000)).toBe('8.0')
    expect(seconds(61_234)).toBe('61.2')
    expect(seconds(-40)).toBe('0.0')
    expect(missesLine(0)).toContain('بلا')
    expect(missesLine(2)).toContain('غلطتين')
    expect(missesLine(4)).toContain('4 غلطات')
    expect(missesLine(12)).toContain('12 غلطة')
  })
})

describe('ضد الساعة: the friends board', () => {
  const entry = (id: string, rank: number, best: number, you = false) => ({ id, nickname: id, avatarUrl: null, rank, best, plays: 1, you })

  test('nothing extra with nobody on it but the player, or no board at all', () => {
    expect(shortBoard({ board: 'sprint', order: 'low', entries: [entry('me', 1, 20_000, true)] })).toBeNull()
    expect(shortBoard({ entries: [] })).toBeNull()
    expect(shortBoard(null)).toBeNull()
    expect(shortBoard({ entries: 'no' })).toBeNull()
  })

  test('ranked, the first five, the player under them when further down; bad lines left out', () => {
    const entries = [
      entry('f7', 7, 70_000),
      entry('f1', 1, 10_000),
      entry('me', 8, 80_000, true),
      entry('f2', 2, 20_000),
      entry('f3', 3, 30_000),
      { id: 'broken', nickname: 3, rank: 'x', best: null },
      entry('f4', 4, 40_000),
      entry('f5', 5, 50_000),
      entry('f6', 6, 60_000),
    ]
    const rows = shortBoard({ entries })
    expect(rows?.map((r) => r.id)).toEqual(['f1', 'f2', 'f3', 'f4', 'f5', 'me'])
    expect(rows?.at(-1)).toEqual({ id: 'me', name: 'me', rank: 8, best: 80_000, you: true })
    const near = shortBoard({ entries: [entry('f1', 1, 9_000), entry('me', 2, 12_000, true)] })
    expect(near?.map((r) => [r.id, r.you])).toEqual([
      ['f1', false],
      ['me', true],
    ])
  })
})
