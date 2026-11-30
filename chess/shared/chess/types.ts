// The public shapes of the chess rules. Everything here is plain data, so a
// position or a move survives JSON (the game saves its state as JSON).

export type Side = 'w' | 'b'

export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k'

export interface Piece {
  type: PieceType
  color: Side
}

/** 0..63: a1 = 0, b1 = 1 … h1 = 7, a2 = 8 … h8 = 63 (file = sq % 8, rank = sq >> 3). */
export type Square = number

/** A plain, JSON-safe position (the game saves states as JSON). */
export interface Position {
  /** Length 64, index = Square. */
  board: (Piece | null)[]
  turn: Side
  castling: { wk: boolean; wq: boolean; bk: boolean; bq: boolean }
  /**
   * The en-passant target square as FEN writes it, or null. `play` sets it after
   * every double pawn push (FEN's rule), whether or not a pawn can take there;
   * `repetitionKey` keeps it only when the capture is really legal.
   */
  ep: Square | null
  halfmove: number
  fullmove: number
}

export type Promotion = 'q' | 'r' | 'b' | 'n'

export interface Move {
  from: Square
  to: Square
  piece: PieceType
  color: Side
  captured?: PieceType
  promotion?: Promotion
  /** King side / queen side; the rook's walk is implied. */
  castle?: 'k' | 'q'
  /** The captured pawn is NOT on `to`. */
  enPassant?: boolean
  /** Gives check. */
  check?: boolean
  /** Gives mate. */
  mate?: boolean
  /** Standard algebraic, with + or #, O-O / O-O-O, e8=Q. */
  san: string
  /** 'e2e4', 'e7e8q', castling as the king's move 'e1g1'. */
  uci: string
}

export type Status = 'play' | 'mate' | 'stalemate' | 'fifty' | 'material'
