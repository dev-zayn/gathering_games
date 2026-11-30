// The fast inner board's vocabulary. The public API speaks in Position and
// Move objects; the move generator and the computer player speak in small
// integers on a 0x88 board, because that is what a phone can search quickly.
//
// 0x88: square = rank * 16 + file. A square is off the board exactly when
// `square & 0x88` is non-zero, so walking a ray needs no edge tables.

export const WHITE = 0
export const BLACK = 1

// Piece codes: the type in the low three bits, the colour in bit 3.
export const PAWN = 1
export const KNIGHT = 2
export const BISHOP = 3
export const ROOK = 4
export const QUEEN = 5
export const KING = 6
export const BLACK_BIT = 8

export const MAX_PIECE_CODE = 16

/** 0x88 square of a 0..63 square. */
export const to88 = (s: number): number => s + (s & ~7)
/** 0..63 square of a 0x88 square. */
export const to64 = (s: number): number => (s + (s & 7)) >> 1

export const KNIGHT_DIRS: readonly number[] = [33, 31, 18, 14, -14, -18, -31, -33]
export const KING_DIRS: readonly number[] = [1, -1, 16, -16, 15, 17, -15, -17]
export const DIAGONALS: readonly number[] = [15, 17, -15, -17]
export const ORTHOGONALS: readonly number[] = [1, -1, 16, -16]

// A move is one integer, so move lists are typed arrays and nothing is
// allocated while searching:
//   bits 0-6 from, 7-13 to (0x88), 14-16 promotion type, 17-18 flag,
//   19-22 captured piece code, 23-26 moving piece code.
export const FLAG_NONE = 0
export const FLAG_DOUBLE = 1
export const FLAG_EP = 2
export const FLAG_CASTLE = 3

export const encodeMove = (
  from: number,
  to: number,
  promo: number,
  flag: number,
  captured: number,
  piece: number,
): number => from | (to << 7) | (promo << 14) | (flag << 17) | (captured << 19) | (piece << 23)

export const mFrom = (m: number): number => m & 0x7f
export const mTo = (m: number): number => (m >> 7) & 0x7f
export const mPromo = (m: number): number => (m >> 14) & 7
export const mFlag = (m: number): number => (m >> 17) & 3
export const mCaptured = (m: number): number => (m >> 19) & 15
export const mPiece = (m: number): number => (m >> 23) & 15
/** From, to and promotion only: what identifies a move across positions (killers). */
export const mKey = (m: number): number => m & 0x1ffff

// Castling rights as bits; a move touching a square keeps only the rights its mask allows.
export const CASTLE_WK = 1
export const CASTLE_WQ = 2
export const CASTLE_BK = 4
export const CASTLE_BQ = 8

export const CASTLE_MASK: Int8Array = (() => {
  const mask = new Int8Array(128).fill(15)
  mask[0x00] = 15 & ~CASTLE_WQ
  mask[0x07] = 15 & ~CASTLE_WK
  mask[0x04] = 15 & ~(CASTLE_WK | CASTLE_WQ)
  mask[0x70] = 15 & ~CASTLE_BQ
  mask[0x77] = 15 & ~CASTLE_BK
  mask[0x74] = 15 & ~(CASTLE_BK | CASTLE_BQ)
  return mask
})()

/** Letters of the types by code (index 0 unused). */
export const TYPE_LETTERS = ' pnbrqk'
