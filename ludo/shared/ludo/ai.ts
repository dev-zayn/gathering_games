// The computer (RULES.md, "The computer"). It only ever picks among the legal moves,
// so it can never break a rule; the levels differ in how they weigh them.

import { HOME, LAST_TRACK, SAFE, trackOf } from './board'
import { applyMove, blocksOf } from './rules'
import type { Board, HouseRules, Move, Progress } from './types'

export type Level = 'easy' | 'medium' | 'hard'

/** How likely one roll of a die is to bring a pawn `d` squares on: a six carries on. */
const reach = (d: number): number => (d >= 1 && d <= 6 ? 1 / 6 : d >= 7 && d <= 12 ? 1 / 36 : 0)

/**
 * The chance (roughly) that some other seat's pawn captures whatever stands on this
 * track square before its turn comes round: each pawn behind it in reach adds its odds.
 */
export function threatOn(b: Board, sq: number, seat: number, rules: HouseRules): number {
  if (SAFE.has(sq)) return 0
  const blocks = rules.blocks ? blocksOf(b) : null
  if (blocks?.get(sq) === seat) return 0
  let risk = 0
  b.pawns.forEach((pawns, s) => {
    if (s === seat || !b.playing[s]) return
    const colour = b.colours[s] ?? 0
    for (const q of pawns) {
      if (q < 0 || q > LAST_TRACK) continue
      // How many of its steps away, along its own way round.
      for (let d = 1; d <= 12 && q + d <= LAST_TRACK; d++) {
        if (trackOf(colour, q + d) === sq) {
          risk += reach(d)
          break
        }
      }
    }
  })
  return risk
}

/** The worth of a pawn standing somewhere: how far it has come. */
const worth = (p: Progress): number => (p < 0 ? 0 : p + 6)

/** How much a move that lines up a capture is worth, against its pawn's own safety. */
const CHASE = 1.2
/** How much a pawn's chance of being captured weighs against its worth. */
const RISK = 3
/** How often the middle level misses the move it would weigh best and plays any. */
const SLIP = 0.2

/**
 * What a pawn of this seat at progress `p` threatens next turn: the other colours'
 * pawns within a roll ahead of it on squares that are not safe, each by its worth.
 */
function chaseFrom(b: Board, seat: number, p: Progress): number {
  const colour = b.colours[seat] ?? 0
  if (p < 0 || p > LAST_TRACK) return 0
  let prize = 0
  for (let d = 1; d <= 6 && p + d <= LAST_TRACK; d++) {
    const sq = trackOf(colour, p + d)
    if (sq === null || SAFE.has(sq)) continue
    b.pawns.forEach((pawns, s) => {
      if (s === seat || !b.playing[s]) return
      const c = b.colours[s] ?? 0
      for (const q of pawns) if (trackOf(c, q) === sq) prize += worth(q) / 6
    })
  }
  return prize
}

function weigh(b: Board, seat: number, m: Move, level: Level, rules: HouseRules): number {
  const colour = b.colours[seat] ?? 0
  const after: Board = { ...b, pawns: applyMove(b, seat, m) }
  const fromSq = trackOf(colour, m.from)
  const toSq = trackOf(colour, m.to)
  const riskBefore = fromSq === null ? 0 : threatOn(b, fromSq, seat, rules)
  const riskAfter = toSq === null ? 0 : threatOn(after, toSq, seat, rules)
  let score = m.to / 10
  if (m.to >= HOME) score += 100
  if (m.from < 0) score += 50
  if (m.from <= LAST_TRACK && m.to > LAST_TRACK && m.to < HOME) score += 18
  if (level === 'medium') {
    score += 60 * m.captured.length
    score -= 30 * Math.min(1, riskAfter * 6) * (m.to <= LAST_TRACK ? 1 : 0)
    score += 20 * Math.min(1, riskBefore * 6)
    if (toSq !== null && SAFE.has(toSq)) score += 8
    return score
  }
  // Hard: what is at stake is the pawn's worth, and what a capture takes is the victim's.
  for (const c of m.captured) score += 40 + worth(c.from) * 1.2
  score -= riskAfter * worth(m.to) * RISK
  score += riskBefore * worth(m.from) * RISK
  // The rest of this seat's pawns: a move that leaves them more exposed is worse.
  b.pawns[seat]?.forEach((p, i) => {
    if (i === m.pawn) return
    const sq = trackOf(colour, p)
    if (sq === null) return
    score -= (threatOn(after, sq, seat, rules) - threatOn(b, sq, seat, rules)) * worth(p) * 3
  })
  score += (chaseFrom(after, seat, m.to) - chaseFrom(b, seat, m.from)) * CHASE
  if (rules.blocks) {
    const blocks = blocksOf(after)
    if (toSq !== null && blocks.get(toSq) === seat) score += 12
    if (fromSq !== null && blocksOf(b).get(fromSq) === seat) score -= 8
  }
  if (toSq !== null && SAFE.has(toSq)) score += 6
  return score
}

/** The computer's pick among the moves a roll allows (never empty). */
export function botMove(b: Board, seat: number, moves: readonly Move[], level: Level, rules: HouseRules, rand: (n: number) => number): Move {
  const first = moves[0]
  if (!first) throw new Error('botMove() with no moves')
  if (level === 'easy' || moves.length === 1) return moves[rand(moves.length)] ?? first
  if (level === 'medium' && rand(1000) < SLIP * 1000) return moves[rand(moves.length)] ?? first
  let best = first
  let top = -Infinity
  for (const m of moves) {
    // A hair of chance between equals, so two games never play alike.
    const s = weigh(b, seat, m, level, rules) + rand(1000) / 100_000
    if (s > top) {
      top = s
      best = m
    }
  }
  return best
}
