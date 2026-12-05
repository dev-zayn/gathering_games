// The computer's play at three levels (RULES.md, "The computer"). It sees what a player at
// the table sees: its own hand, the chain, how many tiles each hand holds, the boneyard's
// size, and what the others gave away by drawing or knocking (`lacks`). Never another hand.

import { bit, endsOf, handPips, has, isDouble, pips, place, sameTile, tilesOf, TOP } from './rules'
import type { Chain, Level, Play, Tile } from './types'

export interface Sight {
  seat: number
  seats: number
  hand: readonly Tile[]
  chain: Chain
  /** Tiles in each hand. */
  counts: readonly number[]
  boneyard: number
  /** Per seat, a bit for each number it is known not to hold. */
  lacks: readonly number[]
  /** This seat's partner, in a game of teams. */
  partner: number | null
}

/** Tiles of each number nobody has seen: not on the table, not in this hand. */
function unseen(hand: readonly Tile[], chain: Chain): number[] {
  const left = Array<number>(TOP + 1).fill(TOP + 1)
  for (const t of [...tilesOf(chain), ...hand]) {
    left[t[0]] = (left[t[0]] ?? 0) - 1
    if (t[1] !== t[0]) left[t[1]] = (left[t[1]] ?? 0) - 1
  }
  return left
}

/** Tiles in a hand that carry a number. */
const holding = (hand: readonly Tile[], n: number): number => hand.filter((t) => has(t, n)).length

/** How good a play looks to the strongest level: many small reasons, added up. */
function weigh(s: Sight, p: Play): number {
  const after = place(s.chain, p.tile, p.end)
  const ends = after ? endsOf(after) : null
  if (!after || !ends) return -Infinity
  const rest = s.hand.filter((t) => !sameTile(t, p.tile))
  if (rest.length === 0) return 1e6
  let score = pips(p.tile) * 1.1
  if (isDouble(p.tile)) score += 7
  // Keep something to answer with on the next go.
  const follow = holding(rest, ends.left) + holding(rest, ends.right) - (ends.left === ends.right ? holding(rest, ends.left) : 0)
  score += follow > 0 ? 6 + Math.min(follow, 3) * 1.5 : -4
  // Keep a spread of numbers: fewer dead ends later.
  score += new Set(rest.flatMap((t) => [t[0], t[1]])).size * 0.8
  // Leave ends the others cannot meet (the next player most), never ones that shut the partner out.
  const n = s.seats
  for (let k = 1; k < n; k++) {
    const seat = (s.seat + k) % n
    const mask = s.lacks[seat] ?? 0
    const both = (mask & bit(ends.left)) !== 0 && (mask & bit(ends.right)) !== 0
    const one = (mask & bit(ends.left)) !== 0 || (mask & bit(ends.right)) !== 0
    if (seat === s.partner) score -= both ? 9 : one ? 2 : 0
    else score += (both ? 9 : one ? 2.5 : 0) * (k === 1 ? 1.5 : 1)
  }
  // Numbers all accounted for: an end nobody else can meet. Worth it when this hand meets it.
  const gone = unseen(rest, after)
  const shut = (v: number) => (gone[v] ?? 0) <= 0
  if (shut(ends.left) && shut(ends.right)) {
    // Nobody but this hand can play: a lock. Good when this hand is the lighter one.
    const mine = handPips(rest)
    const others = s.counts.reduce((sum, c, seat) => (seat === s.seat || seat === s.partner ? sum : sum + c), 0)
    score += follow > 0 ? 12 : mine <= others * 3 ? 6 : -8
  } else if (shut(ends.left) || shut(ends.right)) score += follow > 0 ? 3 : 0
  // Hold back a lone tile of a number when it is this hand's only answer to it.
  for (const v of [p.tile[0], p.tile[1]]) if (holding(s.hand, v) === 1 && v !== ends.left && v !== ends.right) score -= 0.6
  return score
}

/** The heaviest play, doubles first among equals; a tie kept for the play that leaves an answer. */
function heaviest(s: Sight, plays: readonly Play[]): Play {
  let best = plays[0]
  let top = -Infinity
  for (const p of plays) {
    const after = place(s.chain, p.tile, p.end)
    const ends = after ? endsOf(after) : null
    const rest = s.hand.filter((t) => !sameTile(t, p.tile))
    const answer = ends && (holding(rest, ends.left) > 0 || holding(rest, ends.right) > 0) ? 0.5 : 0
    const v = pips(p.tile) * 2 + (isDouble(p.tile) ? 1 : 0) + answer
    if (v > top) {
      top = v
      best = p
    }
  }
  if (!best) throw new Error('heaviest() with no play')
  return best
}

/**
 * The computer's play. سهل: any tile that fits. متوسط: the heaviest tile (doubles first),
 * the way most people play. صعب: weighs every play (see `weigh`).
 */
export function botPlay(s: Sight, plays: readonly Play[], level: Level, rand: (n: number) => number): Play {
  const first = plays[0]
  if (!first) throw new Error('botPlay() with no play')
  if (plays.length === 1) return first
  if (level === 'easy') return plays[rand(plays.length)] ?? first
  if (level === 'medium') return heaviest(s, plays)
  let best = first
  let top = -Infinity
  for (const p of plays) {
    const v = weigh(s, p)
    if (v > top) {
      top = v
      best = p
    }
  }
  return best
}
