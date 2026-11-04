import { describe, expect, test } from 'bun:test'
import { monopoly } from '@engine/games/monopoly'
import type { State } from '@engine/games/monopoly/rules'
import type { GroupId } from '@shared/data/board'
import { DEFAULT_OPTIONS, type MonopolyOptions } from '@shared/protocol'
import { applyEvent, shownOf } from '@shared/shown'
import { ctxOf, noteUneven, soundness } from './helpers'

// Whole games between computer players on the host's clock: wake, settle, and
// after every step the table must hold: every house, hotel, card and dinar
// accounted for, and the log alone must rebuild what the phones draw.

const LIMIT = 12 * 1024
const LONG = (i: number): string => `4b1f${String(i)}a2e-93c7-4d7a-9e41-0f5c6a1d2b3${String(i)}`

interface Tally {
  bankrupt: number
  timeUp: number
  trades: number
  builds: number
  auctions: number
  steps: number
  gaps: number
  biggest: number
}

const tally: Tally = { bankrupt: 0, timeUp: 0, trades: 0, builds: 0, auctions: 0, steps: 0, gaps: 0, biggest: 0 }

function checkStep(prev: State, s: State, humans: readonly string[], now: number, uneven: Set<GroupId>, limit: number): void {
  const ctx = ctxOf(humans, now, [])
  const fresh = s.log.filter((l) => l.n > prev.n)
  noteUneven(uneven, s, fresh.map((l) => l.e))
  const broken = soundness(s, uneven)
  if (broken) throw new Error(`${broken} after ${JSON.stringify(fresh.map((l) => l.e))}`)
  if (s.fumbles > 0) throw new Error(`a computer move was refused after ${JSON.stringify(s.log.slice(-6))}`)

  // The log as a phone gets it, over what the phone drew before.
  const viewer = humans[0] ?? 'bot:1'
  const before = monopoly.view(prev, ctx, viewer).view
  const after = monopoly.view(s, ctx, viewer).view
  const shown = shownOf(before)
  const heard = after.log.filter((l) => l.n > prev.n)
  if (heard.length !== s.n - prev.n) tally.gaps += 1
  const lines = heard.length === s.n - prev.n ? heard : fresh
  for (const l of lines) applyEvent(shown, l.e)
  expect(shown).toEqual(shownOf(after))

  // And a frame the relay will carry, with the room around it.
  const size = JSON.stringify(after).length
  tally.biggest = Math.max(tally.biggest, size)
  if (size > limit) throw new Error(`view of ${String(size)} bytes`)
  for (let i = 1; i < after.log.length; i++) expect(after.log[i]?.n).toBe((after.log[i - 1]?.n ?? 0) + 1)
}

/** A round, played to its end the way the Table plays it. */
function playOut(humans: readonly string[], options: MonopolyOptions, limit = LIMIT): State {
  let now = 5_000_000
  const ctx = (at: number) => ctxOf(humans, at, [])
  let s = monopoly.settle(monopoly.start(ctx(now), options), ctx(now))
  const uneven = new Set<GroupId>()
  for (let step = 0; step < 300_000; step++) {
    if (s.phase === 'over') return s
    const at = monopoly.wakeAt?.(s) ?? null
    if (at === null) throw new Error('nothing to wake for')
    now = Math.max(now, at)
    const prev = s
    const woken = monopoly.wake?.(s, ctx(now))
    if (!woken) throw new Error('no clock')
    s = monopoly.settle(woken, ctx(now))
    tally.steps += 1
    checkStep(prev, s, humans, now, uneven, limit)
    if (s.n === prev.n && (monopoly.wakeAt?.(s) ?? now + 1) <= now) throw new Error(`stuck at step ${String(step)} in ${s.phase}/${s.step}`)
    for (const l of s.log) {
      if (l.n <= prev.n) continue
      if (l.e.k === 'tradeDone') tally.trades += 1
      if (l.e.k === 'level' && l.e.was < l.e.level) tally.builds += 1
      if (l.e.k === 'auctionOpen') tally.auctions += 1
      if (l.e.k === 'bankrupt') tally.bankrupt += 1
      if (l.e.k === 'timeUp') tally.timeUp += 1
    }
  }
  throw new Error('the game never ended')
}

function optionsFor(game: number, bots: number): MonopolyOptions {
  return {
    ...DEFAULT_OPTIONS,
    bots,
    rent: game % 5 === 4 ? 'auto' : 'ask',
    pot: game % 7 === 3,
    goDouble: game % 7 === 5,
    quickStart: game % 3 === 0,
    limitMin: game % 11 === 7 ? 30 : 0,
  }
}

describe('computer players', () => {
  test(
    'eight long ids through whole games still fit the frame',
    () => {
      for (let game = 0; game < 6; game++) {
        const s = playOut(Array.from({ length: 8 }, (_, i) => LONG(i)), { ...optionsFor(game, 0), quickStart: true }, 15 * 1024)
        expect(s.phase).toBe('over')
      }
    },
    { timeout: 120_000 },
  )


  test(
    '300 whole games at 2 to 8 players hold every invariant at every step',
    () => {
      for (let game = 0; game < 300; game++) {
        const n = 2 + (game % 7)
        // Seven computer players at most: the eighth seat is a phone that never came back.
        const s = playOut(n === 8 ? ['gone'] : [], optionsFor(game, Math.min(n, 7)))
        expect(s.phase).toBe('over')
        expect(s.winner).not.toBeNull()
        expect(s.fumbles).toBe(0)
      }
      expect(tally.bankrupt).toBeGreaterThan(100)
      expect(tally.trades).toBeGreaterThan(0)
      expect(tally.builds).toBeGreaterThan(100)
    },
    { timeout: 600_000 },
  )

  test(
    'an absent human is played by the brain to the end, and only humans are scored',
    () => {
      for (let game = 0; game < 40; game++) {
        const humans = ['a', 'b', 'c'].slice(0, 1 + (game % 3))
        const s = playOut(humans, optionsFor(game, 1 + (game % 5)))
        const scores = monopoly.scores(s)
        expect(scores.map((x) => x.player).sort()).toEqual([...humans].sort())
        for (const x of scores) expect(x.score).toBeGreaterThanOrEqual(100_000)
      }
    },
    { timeout: 300_000 },
  )
})
