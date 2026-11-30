// Legal moves as public Move objects, and playing them. Each call loads the
// position onto a fresh inner board, so a Position is never mutated.

import type { Board } from './core/board'
import { boardFrom, positionOf, typeLetter } from './core/convert'
import { BLACK, FLAG_CASTLE, FLAG_EP, mCaptured, mFlag, mFrom, mPiece, mPromo, mTo, to64 } from './core/consts'
import { hasLegalMove, legalList } from './core/gen'
import { matchMove, sanOf } from './san'
import { squareName } from './squares'
import type { Move, Position, Promotion, Square } from './types'

/** The public Move for inner move `m` of board `b` (whose legal moves are `legal`). */
export function publicMove(b: Board, m: number, legal: readonly number[]): Move {
  b.make(m)
  const check = b.inCheck()
  const mate = check && !hasLegalMove(b)
  b.unmake()

  const from = to64(mFrom(m))
  const to = to64(mTo(m))
  const promo = mPromo(m)
  const promotion = promo !== 0 ? (typeLetter(promo) as Promotion) : undefined
  const move: Move = {
    from,
    to,
    piece: typeLetter(mPiece(m)),
    color: mPiece(m) >> 3 === BLACK ? 'b' : 'w',
    check,
    mate,
    san: sanOf(m, legal, check, mate),
    uci: `${squareName(from)}${squareName(to)}${promotion ?? ''}`,
  }
  const captured = mCaptured(m)
  if (captured !== 0) move.captured = typeLetter(captured)
  if (promotion) move.promotion = promotion
  if (mFlag(m) === FLAG_CASTLE) move.castle = (to & 7) === 6 ? 'k' : 'q'
  if (mFlag(m) === FLAG_EP) move.enPassant = true
  return move
}

/** Every legal move, with check, mate and SAN filled in. */
export function legalMoves(p: Position): Move[] {
  const b = boardFrom(p)
  const legal = legalList(b)
  return legal.map((m) => publicMove(b, m, legal))
}

/** The legal moves of the piece on `sq` (none if it is not the side to move's). */
export function movesFrom(p: Position, sq: Square): Move[] {
  return legalMoves(p).filter((m) => m.from === sq)
}

/** A legal move named in UCI ('e2e4', 'e7e8q') or SAN ('Nf3', 'exd5', 'O-O', 'e8=Q+'), or null. */
export function findMove(p: Position, uciOrSan: string): Move | null {
  const b = boardFrom(p)
  const legal = legalList(b)
  const m = matchMove(legal, uciOrSan)
  return m === null ? null : publicMove(b, m, legal)
}

/**
 * The position after a move, as a new object (the input is untouched). `m` is
 * a Move (matched by from, to and promotion) or a UCI/SAN string. Throws if the
 * move is not legal here.
 */
export function play(p: Position, m: Move | string): Position {
  const b = boardFrom(p)
  const legal = legalList(b)
  const inner =
    typeof m === 'string'
      ? matchMove(legal, m)
      : (legal.find(
          (x) =>
            to64(mFrom(x)) === m.from &&
            to64(mTo(x)) === m.to &&
            (mPromo(x) === 0 ? undefined : typeLetter(mPromo(x))) === m.promotion,
        ) ?? null)
  if (inner === null) {
    const name = typeof m === 'string' ? m : m.uci
    throw new Error(`illegal move ${name}`)
  }
  b.make(inner)
  return positionOf(b)
}
