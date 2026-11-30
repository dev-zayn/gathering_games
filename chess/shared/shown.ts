// The board as a phone is showing it: the truth (the view's FEN) moved one
// event at a time, so a piece never lands before it has been seen to slide.
// Pieces keep an id from square to square, which is what lets the screen glide
// one across the board (and bring a taken piece back on a take-back).

import { inCheck, parseFen } from './chess'
import type { PieceType, Side, Square } from './chess/types'
import type { ChessEvent, ChessView } from './protocol'

export interface ShownPiece {
  id: number
  type: PieceType
  color: Side
  sq: Square
}

interface Frame {
  pieces: ShownPiece[]
  last: { from: Square; to: Square } | null
  /** The king in check, if any: its square flares. */
  check: Square | null
  turn: Side
}

export interface Shown extends Frame {
  ply: number
  over: boolean
  /** The frame before each ply this page has played, for a take-back to walk back through. */
  past: Frame[]
  /** The next piece's id. */
  next: number
}

export const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

/** The rook's walk in a castle, by side and wing. */
const ROOK_WALK: Record<Side, Record<'k' | 'q', readonly [Square, Square]>> = {
  w: { k: [7, 5], q: [0, 3] },
  b: { k: [63, 61], q: [56, 59] },
}

const other = (s: Side): Side => (s === 'w' ? 'b' : 'w')

/** A board drawn from a FEN, ids in square order. */
export function shownFromFen(fen: string, last: Shown['last'] = null, ply = 0, over = false): Shown {
  const p = parseFen(fen)
  const pieces: ShownPiece[] = []
  p.board.forEach((piece, sq) => {
    if (piece) pieces.push({ id: pieces.length + 1, type: piece.type, color: piece.color, sq })
  })
  const king = inCheck(p) ? pieces.find((x) => x.type === 'k' && x.color === p.turn)?.sq ?? null : null
  return { pieces, last, check: king, turn: p.turn, ply, over, past: [], next: pieces.length + 1 }
}

/** The truth of a view, as a board this page has not watched being played. */
export const shownOf = (view: ChessView): Shown => shownFromFen(view.fen, view.last, view.sans.length, view.phase === 'over')

const frameOf = (s: Shown): Frame => ({ pieces: s.pieces, last: s.last, check: s.check, turn: s.turn })

/** One event's change to what the board shows. Pure: a new board, the old one left alone. */
export function applyEvent(s: Shown, e: ChessEvent): Shown {
  switch (e.k) {
    case 'start':
      return shownFromFen(START)
    case 'move': {
      const mover = s.pieces.find((x) => x.sq === e.from)
      if (!mover) return s
      const taken = e.ep ? (e.from >> 3) * 8 + (e.to % 8) : e.captured ? e.to : -1
      const walk = e.castle ? ROOK_WALK[e.by][e.castle] : null
      const pieces = s.pieces
        .filter((x) => x.sq !== taken)
        .map((x) => {
          if (x.id === mover.id) return { ...x, sq: e.to, type: e.promotion ?? x.type }
          if (x.sq === walk?.[0]) return { ...x, sq: walk[1] }
          return x
        })
      const turn = other(e.by)
      const check = e.check ? pieces.find((x) => x.type === 'k' && x.color === turn)?.sq ?? null : null
      return { ...s, pieces, last: { from: e.from, to: e.to }, check, turn, ply: e.ply, past: [...s.past, frameOf(s)] }
    }
    case 'undo': {
      const back = s.past.length - e.plies
      const frame = s.past[back]
      const ply = Math.max(0, s.ply - e.plies)
      // A board that saw those moves walks back through them, pieces and all; one that didn't is set from the position.
      if (back < 0 || !frame) return { ...shownFromFen(e.fen, e.last, ply), next: s.next }
      return { ...s, ...frame, ply, over: false, past: s.past.slice(0, back) }
    }
    case 'over':
      return { ...s, over: true }
    case 'offer':
    case 'offerOff':
      return s
  }
}

/** Whether two boards show the same thing (ids aside). */
export function sameShown(a: Shown, b: Shown): boolean {
  const key = (s: Shown) =>
    [...s.pieces]
      .sort((x, y) => x.sq - y.sq)
      .map((x) => `${String(x.sq)}${x.color}${x.type}`)
      .join(',')
  return a.turn === b.turn && a.last?.from === b.last?.from && a.last?.to === b.last?.to && key(a) === key(b)
}
