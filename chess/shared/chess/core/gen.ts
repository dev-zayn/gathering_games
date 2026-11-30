// Pseudo-legal move generation on the inner board. "Pseudo-legal" means the
// moving side's king may be left in check; the caller makes the move and asks
// `leftInCheck()`, which is cheaper than proving legality up front. Castling
// is the exception: its squares are checked here, since the king may not pass
// through check and that is invisible after the move.

import type { Board } from './board'
import {
  BISHOP,
  CASTLE_BK,
  CASTLE_BQ,
  CASTLE_WK,
  CASTLE_WQ,
  DIAGONALS,
  FLAG_CASTLE,
  FLAG_DOUBLE,
  FLAG_EP,
  FLAG_NONE,
  KING,
  KING_DIRS,
  KNIGHT,
  KNIGHT_DIRS,
  ORTHOGONALS,
  PAWN,
  QUEEN,
  ROOK,
  WHITE,
  encodeMove,
} from './consts'

/**
 * Writes the side to move's pseudo-legal moves into `out` from index `start`
 * and returns the index after the last. With `quiets` false only captures and
 * queen promotions are written (what quiescence search looks at).
 */
export function generate(b: Board, out: Int32Array, start: number, quiets: boolean): number {
  const sq = b.sq
  const side = b.side
  const them = side ^ 1
  let n = start

  const up = side === WHITE ? 16 : -16
  const startRank = side === WHITE ? 1 : 6
  const lastRank = side === WHITE ? 7 : 0
  const pawn = PAWN | (side << 3)

  for (let s = 0; s < 120; s++) {
    if ((s & 0x88) !== 0) {
      s += 7
      continue
    }
    const p = sq[s] ?? 0
    if (p === 0 || p >> 3 !== side) continue
    const type = p & 7

    if (type === PAWN) {
      const t = s + up
      const promotes = t >> 4 === lastRank
      if (sq[t] === 0) {
        if (promotes) {
          out[n++] = encodeMove(s, t, QUEEN, FLAG_NONE, 0, pawn)
          if (quiets) {
            out[n++] = encodeMove(s, t, ROOK, FLAG_NONE, 0, pawn)
            out[n++] = encodeMove(s, t, BISHOP, FLAG_NONE, 0, pawn)
            out[n++] = encodeMove(s, t, KNIGHT, FLAG_NONE, 0, pawn)
          }
        } else if (quiets) {
          out[n++] = encodeMove(s, t, 0, FLAG_NONE, 0, pawn)
          if (s >> 4 === startRank && sq[t + up] === 0) {
            out[n++] = encodeMove(s, t + up, 0, FLAG_DOUBLE, 0, pawn)
          }
        }
      }
      for (let c = t - 1; c <= t + 1; c += 2) {
        if ((c & 0x88) !== 0) continue
        const victim = sq[c] ?? 0
        if (victim !== 0) {
          if (victim >> 3 !== them) continue
          if (promotes) {
            out[n++] = encodeMove(s, c, QUEEN, FLAG_NONE, victim, pawn)
            if (quiets) {
              out[n++] = encodeMove(s, c, ROOK, FLAG_NONE, victim, pawn)
              out[n++] = encodeMove(s, c, BISHOP, FLAG_NONE, victim, pawn)
              out[n++] = encodeMove(s, c, KNIGHT, FLAG_NONE, victim, pawn)
            }
          } else {
            out[n++] = encodeMove(s, c, 0, FLAG_NONE, victim, pawn)
          }
        } else if (c === b.ep) {
          out[n++] = encodeMove(s, c, 0, FLAG_EP, PAWN | (them << 3), pawn)
        }
      }
      continue
    }

    if (type === KNIGHT || type === KING) {
      const dirs = type === KNIGHT ? KNIGHT_DIRS : KING_DIRS
      for (const d of dirs) {
        const t = s + d
        if ((t & 0x88) !== 0) continue
        const victim = sq[t] ?? 0
        if (victim === 0) {
          if (quiets) out[n++] = encodeMove(s, t, 0, FLAG_NONE, 0, p)
        } else if (victim >> 3 === them) {
          out[n++] = encodeMove(s, t, 0, FLAG_NONE, victim, p)
        }
      }
      continue
    }

    // Sliders.
    if (type !== ROOK) n = slide(sq, out, n, s, p, DIAGONALS, them, quiets)
    if (type !== BISHOP) n = slide(sq, out, n, s, p, ORTHOGONALS, them, quiets)
  }

  if (quiets && b.castle !== 0) n = castles(b, out, n)
  return n
}

function slide(
  sq: Int8Array,
  out: Int32Array,
  start: number,
  s: number,
  p: number,
  dirs: readonly number[],
  them: number,
  quiets: boolean,
): number {
  let n = start
  for (const d of dirs) {
    for (let t = s + d; (t & 0x88) === 0; t += d) {
      const victim = sq[t] ?? 0
      if (victim === 0) {
        if (quiets) out[n++] = encodeMove(s, t, 0, FLAG_NONE, 0, p)
        continue
      }
      if (victim >> 3 === them) out[n++] = encodeMove(s, t, 0, FLAG_NONE, victim, p)
      break
    }
  }
  return n
}

/** Castling: rights kept, king and rook home, the squares between empty, and the king's walk unattacked. */
function castles(b: Board, out: Int32Array, start: number): number {
  let n = start
  const sq = b.sq
  const side = b.side
  const them = side ^ 1
  const home = side === WHITE ? 0x04 : 0x74
  const king = KING | (side << 3)
  const rook = ROOK | (side << 3)
  if (sq[home] !== king) return n
  const kingRight = side === WHITE ? CASTLE_WK : CASTLE_BK
  const queenRight = side === WHITE ? CASTLE_WQ : CASTLE_BQ
  if ((b.castle & (kingRight | queenRight)) === 0 || b.attacked(home, them)) return n
  if (
    (b.castle & kingRight) !== 0 &&
    sq[home + 3] === rook &&
    sq[home + 1] === 0 &&
    sq[home + 2] === 0 &&
    !b.attacked(home + 1, them) &&
    !b.attacked(home + 2, them)
  ) {
    out[n++] = encodeMove(home, home + 2, 0, FLAG_CASTLE, 0, king)
  }
  if (
    (b.castle & queenRight) !== 0 &&
    sq[home - 4] === rook &&
    sq[home - 1] === 0 &&
    sq[home - 2] === 0 &&
    sq[home - 3] === 0 &&
    !b.attacked(home - 1, them) &&
    !b.attacked(home - 2, them)
  ) {
    out[n++] = encodeMove(home, home - 2, 0, FLAG_CASTLE, 0, king)
  }
  return n
}

/** Every legal move of the side to move, as inner move integers. */
export function legalList(b: Board): number[] {
  const buf = new Int32Array(256)
  const end = generate(b, buf, 0, true)
  const out: number[] = []
  for (let i = 0; i < end; i++) {
    const m = buf[i] ?? 0
    b.make(m)
    if (!b.leftInCheck()) out.push(m)
    b.unmake()
  }
  return out
}

/** Whether the side to move has any legal move at all (stops at the first). */
export function hasLegalMove(b: Board, buf: Int32Array = new Int32Array(256), start = 0): boolean {
  const end = generate(b, buf, start, true)
  for (let i = start; i < end; i++) {
    b.make(buf[i] ?? 0)
    const ok = !b.leftInCheck()
    b.unmake()
    if (ok) return true
  }
  return false
}
