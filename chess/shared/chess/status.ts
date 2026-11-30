// Questions about a position: check, the result, repetition, material.

import { boardFrom } from './core/convert'
import { BLACK, FLAG_EP, WHITE, mFlag, to88 } from './core/consts'
import { generate, hasLegalMove, legalList } from './core/gen'
import { fenHead } from './fen'
import { isLightSquare } from './squares'
import type { PieceType, Position, Side, Square, Status } from './types'

/** The side to move is in check. */
export function inCheck(p: Position): boolean {
  return boardFrom(p).inCheck()
}

/** Whether a piece of `by` attacks `sq` (whatever stands on it). */
export function attacked(p: Position, sq: Square, by: Side): boolean {
  return boardFrom(p).attacked(to88(sq), by === 'w' ? WHITE : BLACK)
}

/**
 * Where the game stands. Mate and stalemate come first (no legal moves);
 * then a dead position (neither side can mate), then the fifty-move rule.
 */
export function status(p: Position): Status {
  const b = boardFrom(p)
  if (!hasLegalMove(b)) return b.inCheck() ? 'mate' : 'stalemate'
  if (!hasMatingMaterial(p, 'w') && !hasMatingMaterial(p, 'b') && deadBishops(p)) return 'material'
  if (p.halfmove >= 100) return 'fifty'
  return 'play'
}

/** True unless both sides' bishops (if any) stand on one colour of square and there are no knights besides a lone one. */
function deadBishops(p: Position): boolean {
  let knights = 0
  let bishops = 0
  let light = 0
  p.board.forEach((pc, sq) => {
    if (!pc) return
    if (pc.type === 'n') knights++
    if (pc.type === 'b') {
      bishops++
      if (isLightSquare(sq)) light++
    }
  })
  if (knights === 0) return light === 0 || light === bishops
  return knights === 1 && bishops === 0
}

/**
 * Whether `side` could ever mate: false with a bare king, a king and one
 * knight, or a king and bishops all on one colour (what turns a flag fall
 * into a draw).
 */
export function hasMatingMaterial(p: Position, side: Side): boolean {
  let knights = 0
  let bishops = 0
  let light = 0
  for (let sq = 0; sq < 64; sq++) {
    const pc = p.board[sq]
    if (pc?.color !== side) continue
    if (pc.type === 'p' || pc.type === 'r' || pc.type === 'q') return true
    if (pc.type === 'n') knights++
    if (pc.type === 'b') {
      bishops++
      if (isLightSquare(sq)) light++
    }
  }
  if (knights === 0) return light !== 0 && light !== bishops
  return knights > 1 || bishops > 0
}

/**
 * What threefold repetition compares: placement, side to move, castling
 * rights, and the en-passant square only when an en-passant capture is
 * really legal (a pinned pawn's ep square does not count).
 */
export function repetitionKey(p: Position): string {
  let ep: Square | null = null
  if (p.ep !== null) {
    const b = boardFrom(p)
    if (legalList(b).some((m) => mFlag(m) === FLAG_EP)) ep = p.ep
  }
  return fenHead(p, ep)
}

/** Leaf nodes of the legal move tree `depth` plies deep (tests the move generator). */
export function perft(p: Position, depth: number): number {
  if (depth <= 0) return 1
  const b = boardFrom(p, depth + 1)
  const buf = new Int32Array(256 * (depth + 1))
  const walk = (d: number, start: number): number => {
    const end = generate(b, buf, start, true)
    let nodes = 0
    for (let i = start; i < end; i++) {
      b.make(buf[i] ?? 0)
      if (!b.leftInCheck()) nodes += d === 1 ? 1 : walk(d - 1, end)
      b.unmake()
    }
    return nodes
  }
  return walk(depth, 0)
}

const VALUE: Record<PieceType, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }

/** Material on the board in pawns (p1 n3 b3 r5 q9). */
export function material(p: Position): { w: number; b: number } {
  const out = { w: 0, b: 0 }
  for (const pc of p.board) if (pc) out[pc.color] += VALUE[pc.type]
  return out
}

const START_SET: [PieceType, number][] = [
  ['q', 1],
  ['r', 2],
  ['b', 2],
  ['n', 2],
]

/**
 * The pieces each side has lost against the starting set, most valuable first.
 * A promoted pawn's extra piece is taken to have come from a pawn, so no count
 * goes negative.
 */
export function capturedPieces(p: Position): { w: PieceType[]; b: PieceType[] } {
  const lost = (side: Side): PieceType[] => {
    const count: Record<PieceType, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 }
    for (const pc of p.board) if (pc?.color === side) count[pc.type]++
    const out: PieceType[] = []
    let promoted = 0
    for (const [type, start] of START_SET) {
      promoted += Math.max(0, count[type] - start)
      for (let i = count[type]; i < start; i++) out.push(type)
    }
    for (let i = count.p + promoted; i < 8; i++) out.push('p')
    return out
  }
  return { w: lost('w'), b: lost('b') }
}
