// Between the public Position (plain data, JSON-safe) and the inner board.

import type { Piece, PieceType, Position } from '../types'
import { Board } from './board'
import {
  BLACK,
  BLACK_BIT,
  CASTLE_BK,
  CASTLE_BQ,
  CASTLE_WK,
  CASTLE_WQ,
  TYPE_LETTERS,
  WHITE,
  to64,
  to88,
} from './consts'

export function typeCode(t: PieceType): number {
  return TYPE_LETTERS.indexOf(t)
}

export function typeLetter(code: number): PieceType {
  const letter = TYPE_LETTERS.charAt(code & 7)
  if (letter === 'p' || letter === 'n' || letter === 'b' || letter === 'r' || letter === 'q' || letter === 'k') {
    return letter
  }
  throw new Error(`no piece type ${String(code)}`)
}

export function pieceCode(pc: Piece): number {
  return typeCode(pc.type) | (pc.color === 'b' ? BLACK_BIT : 0)
}

export function pieceOf(code: number): Piece | null {
  if (code === 0) return null
  return { type: typeLetter(code), color: code >> 3 === BLACK ? 'b' : 'w' }
}

/** A fresh inner board for a position. `capacity` is how many moves deep it may be played. */
export function boardFrom(p: Position, capacity = 16): Board {
  const b = new Board(capacity)
  for (let s = 0; s < 64; s++) {
    const pc = p.board[s]
    if (pc) b.add(to88(s), pieceCode(pc))
  }
  b.side = p.turn === 'w' ? WHITE : BLACK
  b.castle =
    (p.castling.wk ? CASTLE_WK : 0) |
    (p.castling.wq ? CASTLE_WQ : 0) |
    (p.castling.bk ? CASTLE_BK : 0) |
    (p.castling.bq ? CASTLE_BQ : 0)
  b.ep = p.ep === null ? -1 : to88(p.ep)
  b.halfmove = p.halfmove
  b.fullmove = p.fullmove
  b.finishHash()
  return b
}

export function positionOf(b: Board): Position {
  const board: (Piece | null)[] = []
  for (let s = 0; s < 64; s++) board.push(pieceOf(b.sq[to88(s)] ?? 0))
  return {
    board,
    turn: b.side === WHITE ? 'w' : 'b',
    castling: {
      wk: (b.castle & CASTLE_WK) !== 0,
      wq: (b.castle & CASTLE_WQ) !== 0,
      bk: (b.castle & CASTLE_BK) !== 0,
      bq: (b.castle & CASTLE_BQ) !== 0,
    },
    ep: b.ep < 0 ? null : to64(b.ep),
    halfmove: b.halfmove,
    fullmove: b.fullmove,
  }
}
