// The computer opponent's three levels, and the plain "best move" a hint key
// asks for. All randomness comes through `Think.rand`, so a test can seed it.

import { boardFrom } from '../core/convert'
import { legalList } from '../core/gen'
import { parseFen } from '../fen'
import { publicMove } from '../moves'
import type { Move, Position } from '../types'
import { pickEasy } from './easy'
import { iterate, setNoise } from './root'
import { MATE, MATE_BOUND, Searcher } from './search'

export type Level = 'easy' | 'medium' | 'hard'

export interface Think {
  level: Level
  /** Uniform in [0, 1). */
  rand: () => number
  /** `repetitionKey`s of the game's positions so far: going back to one scores as a draw. */
  history?: readonly string[]
  /** Overrides the level's thinking time. */
  timeMs?: number
}

export interface BestMove {
  move: Move
  /** Centipawns from the side to move's view; beyond ±29000 it is a mate. */
  score: number
  /** The deepest iteration that finished. */
  depth: number
  nodes: number
  /** Moves to mate when the search found one: positive if the side to move mates, negative if it is mated. */
  mate?: number
}

/** The search board can be played this many moves deep (the search's ply limit plus room). */
const DEPTH_ROOM = 128

const hashCache = new Map<string, readonly [number, number]>()

/** Earlier positions' hashes, lo → hi. Keys are parsed once and cached: the history grows by one a move. */
function seenOf(history: readonly string[] | undefined): Map<number, number> {
  const seen = new Map<number, number>()
  for (const key of history ?? []) {
    let h = hashCache.get(key)
    if (!h) {
      try {
        const head = key.trim().split(/\s+/).slice(0, 4).join(' ')
        const b = boardFrom(parseFen(`${head} 0 1`))
        h = [b.hashLo, b.hashHi]
      } catch {
        continue
      }
      if (hashCache.size > 4096) hashCache.clear()
      hashCache.set(key, h)
    }
    seen.set(h[0], h[1])
  }
  return seen
}

function mateIn(score: number): number | undefined {
  if (Math.abs(score) < MATE_BOUND) return undefined
  const moves = Math.ceil((MATE - Math.abs(score)) / 2)
  return score > 0 ? moves : -moves
}

/** The strongest move found in `timeMs` (also the hint key's answer). Null when there is no legal move. */
export function bestMove(
  p: Position,
  opts: { timeMs: number; maxDepth?: number; history?: readonly string[] },
): BestMove | null {
  const b = boardFrom(p, DEPTH_ROOM)
  const legal = legalList(b)
  if (legal.length === 0) return null
  const r = iterate(new Searcher(b, [...legal], seenOf(opts.history)), opts.timeMs, opts.maxDepth ?? 64)
  const out: BestMove = { move: publicMove(b, r.move, legal), score: r.score, depth: r.depth, nodes: r.nodes }
  const mate = mateIn(r.score)
  if (mate !== undefined) out.mate = mate
  return out
}

/** Plies played so far, from the move counters. */
const pliesOf = (p: Position): number => (p.fullmove - 1) * 2 + (p.turn === 'b' ? 1 : 0)

/** The computer's move at a level; null only when there is no legal move. */
export function botMove(p: Position, t: Think): Move | null {
  const b = boardFrom(p, DEPTH_ROOM)
  const legal = legalList(b)
  const only = legal[0]
  if (only === undefined) return null
  if (legal.length === 1) return publicMove(b, only, legal)

  // Openings vary at every level: in the first plies a few centipawns of noise lets near-equal moves take turns.
  const opening = pliesOf(p) < 8
  const searcher = new Searcher(b, [...legal], seenOf(t.history))
  let m: number
  switch (t.level) {
    case 'easy':
      m = pickEasy(searcher, t.rand, opening)
      break
    case 'hard':
      setNoise(searcher, opening ? 10 : 0, t.rand)
      m = iterate(searcher, t.timeMs ?? 1200, 64).move
      break
    default:
      // 'medium', and whatever an old save might carry.
      setNoise(searcher, 15, t.rand)
      m = iterate(searcher, t.timeMs ?? 500, 4).move
  }
  return publicMove(b, m, legal)
}
