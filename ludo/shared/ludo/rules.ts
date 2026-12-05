// The rules of a move (RULES.md, "A turn", "Capturing"): which pawns a roll can move,
// what each move captures, and the board after it. Pure: nothing here keeps state.

import { HOME, LAST_TRACK, SAFE, START, trackOf } from './board'
import { PAWNS, type Board, type Capture, type HouseRules, type Move, type Progress } from './types'

const SIX = 6

/** The track squares held by a block (two or more of one colour), and whose block it is. */
export function blocksOf(b: Board): Map<number, number> {
  const out = new Map<number, number>()
  b.pawns.forEach((pawns, seat) => {
    if (!b.playing[seat]) return
    const colour = b.colours[seat] ?? 0
    const count = new Map<number, number>()
    for (const p of pawns) {
      const sq = trackOf(colour, p)
      if (sq !== null) count.set(sq, (count.get(sq) ?? 0) + 1)
    }
    for (const [sq, n] of count) if (n >= 2) out.set(sq, seat)
  })
  return out
}

/** Whether another seat's block stands on this track square. */
const blockedFor = (blocks: Map<number, number> | null, sq: number, seat: number): boolean => {
  const owner = blocks?.get(sq)
  return owner !== undefined && owner !== seat
}

/** The pawns of other seats on a track square. */
function othersOn(b: Board, sq: number, seat: number): Capture[] {
  const out: Capture[] = []
  b.pawns.forEach((pawns, s) => {
    if (s === seat || !b.playing[s]) return
    const colour = b.colours[s] ?? 0
    pawns.forEach((p, pawn) => {
      if (trackOf(colour, p) === sq) out.push({ seat: s, pawn, from: p })
    })
  })
  return out
}

/** The move a roll makes of one pawn, or null when that pawn cannot move. */
export function moveOf(b: Board, seat: number, pawn: number, die: number, rules: HouseRules): Move | null {
  const from = b.pawns[seat]?.[pawn]
  const colour = b.colours[seat]
  if (from === undefined || colour === undefined || !b.playing[seat]) return null
  const blocks = rules.blocks ? blocksOf(b) : null
  let to: Progress
  if (from < 0) {
    if (die !== SIX || blockedFor(blocks, START[colour], seat)) return null
    to = 0
  } else {
    to = from + die
    if (from >= HOME || to > HOME) return null
    // A block on the way, or where it would land, stops it.
    for (let step = from + 1; step <= Math.min(to, LAST_TRACK); step++) {
      const sq = trackOf(colour, step)
      if (sq !== null && blockedFor(blocks, sq, seat)) return null
    }
  }
  const landing = trackOf(colour, to)
  const captured = landing !== null && !SAFE.has(landing) ? othersOn(b, landing, seat) : []
  return { pawn, from, to, captured }
}

/** Every pawn of a seat the roll can move, one move each. */
export function legalMoves(b: Board, seat: number, die: number, rules: HouseRules): Move[] {
  const out: Move[] = []
  for (let pawn = 0; pawn < PAWNS; pawn++) {
    const m = moveOf(b, seat, pawn, die, rules)
    if (m) out.push(m)
  }
  return out
}

/** The moves that end differently: pawns on one square (or all in the yard) are one choice. */
export function distinctMoves(moves: readonly Move[]): Move[] {
  const seen = new Set<number>()
  return moves.filter((m) => {
    if (seen.has(m.from)) return false
    seen.add(m.from)
    return true
  })
}

/** The board after a move: the pawn on, any captured pawns home to their yards. */
export function applyMove(b: Board, seat: number, m: Move): Progress[][] {
  const pawns = b.pawns.map((ps) => [...ps])
  const mine = pawns[seat]
  if (mine) mine[m.pawn] = m.to
  for (const c of m.captured) {
    const theirs = pawns[c.seat]
    if (theirs) theirs[c.pawn] = -1
  }
  return pawns
}

/** Four pawns home. */
export const allHome = (pawns: readonly Progress[]): boolean => pawns.every((p) => p >= HOME)

/** How far a seat's pawns have come, added up (the yard 0, home 57 each). */
export const progressOf = (pawns: readonly Progress[]): number => pawns.reduce((sum, p) => sum + Math.max(0, p + 1), 0)

/** Whether a move earns another roll (RULES.md, "Rolling again"). */
export const earnsRoll = (die: number, m: Move | null, rules: HouseRules): boolean =>
  die === SIX || (m !== null && ((rules.captureBonus && m.captured.length > 0) || (rules.homeBonus && m.to >= HOME)))
