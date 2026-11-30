// FEN in and out. Parsing is strict about anything that would break the rules
// engine (a missing king, a pawn on the first rank, the side not to move in
// check) and forgiving about stale details it can tidy (castling rights whose
// king or rook has left home, an en-passant square no pawn could have made).

import { boardFrom } from './core/convert'
import { BLACK, WHITE } from './core/consts'
import { parseSquare, squareName } from './squares'
import type { Piece, PieceType, Position, Side } from './types'

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

const TYPES = 'pnbrqk'

function bad(fen: string, why: string): Error {
  return new Error(`bad FEN (${why}): ${fen}`)
}

function parsePlacement(fen: string, field: string): (Piece | null)[] {
  const ranks = field.split('/')
  if (ranks.length !== 8) throw bad(fen, 'needs 8 ranks')
  const board: (Piece | null)[] = new Array<Piece | null>(64).fill(null)
  ranks.forEach((row, i) => {
    const rank = 7 - i
    let file = 0
    for (const ch of row) {
      if (ch >= '1' && ch <= '8') {
        file += Number(ch)
      } else {
        const type = TYPES.indexOf(ch.toLowerCase())
        if (type < 0 || file > 7) throw bad(fen, `rank ${String(rank + 1)}`)
        board[rank * 8 + file] = { type: TYPES.charAt(type) as PieceType, color: ch === ch.toLowerCase() ? 'b' : 'w' }
        file++
      }
      if (file > 8) throw bad(fen, `rank ${String(rank + 1)} is too long`)
    }
    if (file !== 8) throw bad(fen, `rank ${String(rank + 1)} is too short`)
  })
  return board
}

const at = (board: readonly (Piece | null)[], sq: number, type: PieceType, color: Side): boolean => {
  const pc = board[sq]
  return pc?.type === type && pc.color === color
}

export function parseFen(fen: string): Position {
  const fields = fen.trim().split(/\s+/)
  if (fields.length < 4 || fields.length > 6) throw bad(fen, 'needs 4 to 6 fields')
  const [placement = '', turnField = '', castleField = '', epField = '', halfField = '0', fullField = '1'] = fields
  const board = parsePlacement(fen, placement)

  let whiteKings = 0
  let blackKings = 0
  board.forEach((pc, sq) => {
    if (!pc) return
    if (pc.type === 'k') {
      if (pc.color === 'w') whiteKings++
      else blackKings++
    }
    if (pc.type === 'p' && (sq < 8 || sq >= 56)) throw bad(fen, 'a pawn on the first or last rank')
  })
  if (whiteKings !== 1 || blackKings !== 1) throw bad(fen, 'needs one king a side')

  if (turnField !== 'w' && turnField !== 'b') throw bad(fen, 'side to move')
  const turn: Side = turnField

  if (castleField !== '-' && !/^(K?Q?k?q?)$/.test(castleField)) throw bad(fen, 'castling')
  const castling = {
    wk: castleField.includes('K') && at(board, 4, 'k', 'w') && at(board, 7, 'r', 'w'),
    wq: castleField.includes('Q') && at(board, 4, 'k', 'w') && at(board, 0, 'r', 'w'),
    bk: castleField.includes('k') && at(board, 60, 'k', 'b') && at(board, 63, 'r', 'b'),
    bq: castleField.includes('q') && at(board, 60, 'k', 'b') && at(board, 56, 'r', 'b'),
  }

  let ep: number | null = null
  if (epField !== '-') {
    const sq = parseSquare(epField)
    if (sq === null) throw bad(fen, 'en passant')
    // White to move: Black just pushed to rank 5, the target is on rank 6 (and the mirror).
    const rank = sq >> 3
    if (rank !== (turn === 'w' ? 5 : 2)) throw bad(fen, 'en passant rank')
    const pusher: Side = turn === 'w' ? 'b' : 'w'
    const pawnSq = turn === 'w' ? sq - 8 : sq + 8
    const fromSq = turn === 'w' ? sq + 8 : sq - 8
    // Kept only if a pawn really could have just made that double step.
    if (at(board, pawnSq, 'p', pusher) && !board[sq] && !board[fromSq]) ep = sq
  }

  if (!/^\d+$/.test(halfField) || !/^\d+$/.test(fullField)) throw bad(fen, 'move counters')
  const position: Position = {
    board,
    turn,
    castling,
    ep,
    halfmove: Number(halfField),
    fullmove: Math.max(1, Number(fullField)),
  }

  const b = boardFrom(position)
  const waiting = b.side === WHITE ? BLACK : WHITE
  if (b.attacked(b.kings[waiting] ?? 0, b.side)) throw bad(fen, 'the side not to move is in check')
  return position
}

function placementOf(p: Position): string {
  const rows: string[] = []
  for (let rank = 7; rank >= 0; rank--) {
    let row = ''
    let empty = 0
    for (let file = 0; file < 8; file++) {
      const pc = p.board[rank * 8 + file]
      if (!pc) {
        empty++
        continue
      }
      if (empty > 0) row += String(empty)
      empty = 0
      row += pc.color === 'w' ? pc.type.toUpperCase() : pc.type
    }
    if (empty > 0) row += String(empty)
    rows.push(row)
  }
  return rows.join('/')
}

export function castlingField(p: Position): string {
  const c = p.castling
  const s = `${c.wk ? 'K' : ''}${c.wq ? 'Q' : ''}${c.bk ? 'k' : ''}${c.bq ? 'q' : ''}`
  return s === '' ? '-' : s
}

/** The first four FEN fields with a chosen ep square: what repetition compares. */
export function fenHead(p: Position, ep: number | null): string {
  return `${placementOf(p)} ${p.turn} ${castlingField(p)} ${ep === null ? '-' : squareName(ep)}`
}

export function toFen(p: Position): string {
  return `${fenHead(p, p.ep)} ${String(p.halfmove)} ${String(p.fullmove)}`
}
