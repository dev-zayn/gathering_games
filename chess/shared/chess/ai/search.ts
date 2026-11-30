// The computer player's tree search: negamax alpha-beta (principal variation
// search) with a transposition table, null-move pruning, late-move
// reductions, killer and history move ordering, check extension, and a
// quiescence search over captures so a line never stops mid-exchange.
// Everything runs on one inner board with make/unmake and preallocated move
// lists, so nothing is allocated per node. The root and iterative deepening
// live in root.ts.

import type { Board } from '../core/board'
import { generate } from '../core/gen'
import { mCaptured, mKey, mPiece, mPromo, mTo } from '../core/consts'
import { deadDraw, evaluate, hasPieces } from './eval'
import { TT_EXACT, TT_LOWER, TT_UPPER, TranspositionTable } from './tt'

export const MATE = 30000
/** Scores beyond this are mates: MATE - n means mate in n plies. */
export const MATE_BOUND = MATE - 1000
export const INF = 32000
const MAX_PLY = 96
const PER_PLY = 256
/** Rough piece values for ordering captures (victim first) and for delta pruning. */
const VALUE = [0, 100, 320, 330, 500, 900, 0]

const ORDER_TT = 3_000_000
const ORDER_CAPTURE = 2_000_000
const ORDER_KILLER1 = 1_900_000
const ORDER_KILLER2 = 1_800_000
const HISTORY_CAP = 1_000_000

let sharedTable: TranspositionTable | null = null

const toTT = (s: number, ply: number): number => (s >= MATE_BOUND ? s + ply : s <= -MATE_BOUND ? s - ply : s)
const fromTT = (s: number, ply: number): number => (s >= MATE_BOUND ? s - ply : s <= -MATE_BOUND ? s + ply : s)

export class Searcher {
  readonly b: Board
  readonly tt: TranspositionTable
  readonly moves = new Int32Array(MAX_PLY * PER_PLY)
  readonly order = new Int32Array(MAX_PLY * PER_PLY)
  readonly killers = new Int32Array(MAX_PLY * 2)
  readonly history = new Int32Array(16 * 128)
  /** Hashes (lo → hi) of earlier positions of the game: coming back to one is a draw. */
  readonly seen: ReadonlyMap<number, number>
  /** Legal root moves, best first after each iteration, and each one's fixed noise. */
  root: number[]
  noise: number[]
  nodes = 0
  stop = false
  deadline = Infinity

  constructor(b: Board, root: number[], seen: ReadonlyMap<number, number>) {
    this.b = b
    this.root = root
    this.noise = root.map(() => 0)
    this.seen = seen
    sharedTable ??= new TranspositionTable(18)
    this.tt = sharedTable
    this.tt.clear()
  }

  /** Counts a node and looks at the clock every 1024; true once time is up. */
  private tick(): boolean {
    if ((++this.nodes & 1023) === 0 && performance.now() >= this.deadline) this.stop = true
    return this.stop
  }

  /** A draw by the fifty-move rule, bare material, or a position seen before (on this line or in the game). */
  private drawn(): boolean {
    const b = this.b
    if (b.halfmove >= 100 || deadDraw(b)) return true
    const lo = b.hashLo
    const hi = b.hashHi
    const n = b.n
    const back = Math.min(b.halfmove, n)
    for (let i = 2; i <= back; i += 2) {
      if (b.uLo[n - i] === lo && b.uHi[n - i] === hi) return true
    }
    return b.halfmove >= n && this.seen.get(lo) === hi
  }

  /** How promising a move looks before searching it: TT move, captures (MVV-LVA), killers, history. */
  staticOrder(m: number, ttMove: number, ply: number): number {
    if (m === ttMove) return ORDER_TT
    const captured = mCaptured(m)
    const promo = mPromo(m)
    if (captured !== 0 || promo !== 0) {
      return ORDER_CAPTURE + (VALUE[captured & 7] ?? 0) * 8 + (VALUE[promo] ?? 0) - (mPiece(m) & 7)
    }
    const key = mKey(m)
    if (key === this.killers[ply * 2]) return ORDER_KILLER1
    if (key === this.killers[ply * 2 + 1]) return ORDER_KILLER2
    return this.history[mPiece(m) * 128 + mTo(m)] ?? 0
  }

  /** Moves the best-ordered remaining move to slot i (selection sort, one step at a time). */
  private pick(i: number, end: number): number {
    const moves = this.moves
    const order = this.order
    let bi = i
    let bs = order[i] ?? 0
    for (let j = i + 1; j < end; j++) {
      const s = order[j] ?? 0
      if (s > bs) {
        bs = s
        bi = j
      }
    }
    const m = moves[bi] ?? 0
    if (bi !== i) {
      moves[bi] = moves[i] ?? 0
      order[bi] = order[i] ?? 0
      moves[i] = m
      order[i] = bs
    }
    return m
  }

  negamax(depthIn: number, alphaIn: number, betaIn: number, ply: number, nullOk: boolean): number {
    if (this.tick()) return 0
    const b = this.b
    if (this.drawn()) return 0
    if (ply >= MAX_PLY - 1) return evaluate(b)

    // Mate distance: no line from here can beat a mate already found nearer the root.
    let alpha = Math.max(alphaIn, -MATE + ply)
    const beta = Math.min(betaIn, MATE - ply - 1)
    if (alpha >= beta) return alpha

    const inCheck = b.inCheck()
    const depth = inCheck ? depthIn + 1 : depthIn
    if (depth <= 0) return this.quiesce(alpha, beta, ply)
    const pv = beta - alpha > 1

    const tt = this.tt
    let ttMove = 0
    const slot = tt.probe(b.hashLo, b.hashHi)
    if (slot >= 0) {
      ttMove = tt.moves[slot] ?? 0
      if (!pv && (tt.depths[slot] ?? 0) >= depth) {
        const s = fromTT(tt.scores[slot] ?? 0, ply)
        const flag = tt.flags[slot]
        if (flag === TT_EXACT || (flag === TT_LOWER && s >= beta) || (flag === TT_UPPER && s <= alpha)) return s
      }
    }

    const staticEval = inCheck ? -INF : evaluate(b)
    if (!pv && !inCheck && Math.abs(beta) < MATE_BOUND) {
      // Reverse futility: far above beta near the leaves, the side to move won't throw it all away.
      if (depth <= 3 && staticEval - 120 * depth >= beta) return staticEval
      // Null move: if passing still beats beta, a real move will too (unsafe with only pawns: zugzwang).
      if (nullOk && depth >= 3 && staticEval >= beta && hasPieces(b, b.side)) {
        const r = depth > 6 ? 3 : 2
        b.makeNull()
        const s = -this.negamax(depth - 1 - r, -beta, -beta + 1, ply + 1, false)
        b.unmakeNull()
        if (this.stop) return 0
        if (s >= beta) return s >= MATE_BOUND ? beta : s
      }
    }

    const start = ply * PER_PLY
    const end = generate(b, this.moves, start, true)
    for (let i = start; i < end; i++) this.order[i] = this.staticOrder(this.moves[i] ?? 0, ttMove, ply)

    let legal = 0
    let bestScore = -INF
    let bestMove = 0
    let flag = TT_UPPER
    const futile = !pv && !inCheck && depth <= 2 && staticEval + 100 + 150 * depth <= alpha
    for (let i = start; i < end; i++) {
      const m = this.pick(i, end)
      b.make(m)
      if (b.leftInCheck()) {
        b.unmake()
        continue
      }
      legal++
      const givesCheck = b.inCheck()
      const quiet = mCaptured(m) === 0 && mPromo(m) === 0
      if (futile && quiet && !givesCheck && legal > 1) {
        b.unmake()
        continue
      }
      let score: number
      if (legal === 1) {
        score = -this.negamax(depth - 1, -beta, -alpha, ply + 1, true)
      } else {
        // Late quiet moves are rarely best: look at them shallower first, and properly only if they surprise.
        let r = 0
        const ordered = this.order[i] ?? 0
        if (depth >= 3 && quiet && !inCheck && !givesCheck && legal > 3 && ordered < ORDER_KILLER2) {
          r = legal > 10 ? 2 : 1
          if (depth >= 6 && legal > 16) r++
          r = Math.min(r, depth - 2)
        }
        score = -this.negamax(depth - 1 - r, -alpha - 1, -alpha, ply + 1, true)
        if (score > alpha && r > 0) score = -this.negamax(depth - 1, -alpha - 1, -alpha, ply + 1, true)
        if (score > alpha && score < beta) score = -this.negamax(depth - 1, -beta, -alpha, ply + 1, true)
      }
      b.unmake()
      if (this.stop) return 0
      if (score > bestScore) {
        bestScore = score
        bestMove = m
        if (score > alpha) {
          alpha = score
          flag = TT_EXACT
          if (score >= beta) {
            flag = TT_LOWER
            if (quiet) this.rememberQuiet(m, ply, depth)
            break
          }
        }
      }
    }

    if (legal === 0) return inCheck ? -MATE + ply : 0
    // Every move was pruned as futile: an upper bound at alpha.
    if (bestScore === -INF) return alpha
    tt.store(b.hashLo, b.hashHi, depth, toTT(bestScore, ply), flag, bestMove)
    return bestScore
  }

  private rememberQuiet(m: number, ply: number, depth: number): void {
    const key = mKey(m)
    if (this.killers[ply * 2] !== key) {
      this.killers[ply * 2 + 1] = this.killers[ply * 2] ?? 0
      this.killers[ply * 2] = key
    }
    const h = mPiece(m) * 128 + mTo(m)
    this.history[h] = Math.min(HISTORY_CAP, (this.history[h] ?? 0) + depth * depth)
  }

  /** Captures (and queen promotions) until the position is quiet; all moves when in check. */
  quiesce(alphaIn: number, beta: number, ply: number): number {
    if (this.tick()) return 0
    const b = this.b
    if (ply >= MAX_PLY - 1) return evaluate(b)
    const inCheck = b.inCheck()
    let alpha = alphaIn
    let best: number
    let standPat = 0
    if (inCheck) {
      best = -MATE + ply
    } else {
      // Standing pat: the side to move need not capture.
      standPat = evaluate(b)
      if (standPat >= beta) return standPat
      if (standPat > alpha) alpha = standPat
      best = standPat
    }

    const start = ply * PER_PLY
    const end = generate(b, this.moves, start, inCheck)
    for (let i = start; i < end; i++) this.order[i] = this.staticOrder(this.moves[i] ?? 0, 0, ply)
    for (let i = start; i < end; i++) {
      const m = this.pick(i, end)
      // Delta pruning: even winning this piece clean would not lift the score to alpha.
      if (!inCheck && mPromo(m) === 0 && standPat + (VALUE[mCaptured(m) & 7] ?? 0) + 200 <= alpha) continue
      b.make(m)
      if (b.leftInCheck()) {
        b.unmake()
        continue
      }
      const score = -this.quiesce(-beta, -alpha, ply + 1)
      b.unmake()
      if (this.stop) return 0
      if (score > best) {
        best = score
        if (score > alpha) {
          alpha = score
          if (score >= beta) break
        }
      }
    }
    return best
  }
}
