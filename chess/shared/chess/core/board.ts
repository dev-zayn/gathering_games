// The inner board: a 0x88 array of piece codes with make/unmake, an
// incremental Zobrist hash and incremental tapered material + piece-square
// sums. Both the public API (converted to and from a Position per call) and
// the computer player's search run on it, so perft tests the very code the
// search trusts.

import {
  BLACK,
  BLACK_BIT,
  CASTLE_MASK,
  FLAG_CASTLE,
  FLAG_DOUBLE,
  FLAG_EP,
  KING,
  MAX_PIECE_CODE,
  PAWN,
  ROOK,
  WHITE,
  mFlag,
  mFrom,
  mPromo,
  mTo,
} from './consts'
import { attackedOn } from './attack'
import { PHASE_INC, PST_EG, PST_MG } from './pst'
import {
  Z_CASTLE_HI,
  Z_CASTLE_LO,
  Z_EP_HI,
  Z_EP_LO,
  Z_PIECE_HI,
  Z_PIECE_LO,
  Z_SIDE_HI,
  Z_SIDE_LO,
} from './zobrist'

export class Board {
  readonly sq = new Int8Array(128)
  side = WHITE
  /** CASTLE_* bits. */
  castle = 0
  /** En-passant target (0x88), or -1. */
  ep = -1
  halfmove = 0
  fullmove = 1
  readonly kings = new Int16Array(2)
  /** Pieces on the board by code. */
  readonly counts = new Int8Array(MAX_PIECE_CODE)
  hashLo = 0
  hashHi = 0
  /** Material + piece-square sums, White minus Black, middlegame and endgame. */
  mg = 0
  eg = 0
  /** 0 (bare kings) .. 24 (all pieces): how much of the middlegame is left. */
  phase = 0

  /** Moves made since the board was loaded, and what each needs to be undone. */
  n = 0
  readonly uMove: Int32Array
  readonly uCaptured: Int8Array
  readonly uCastle: Int8Array
  readonly uEp: Int16Array
  readonly uHalf: Int16Array
  readonly uLo: Int32Array
  readonly uHi: Int32Array
  readonly uMg: Int32Array
  readonly uEg: Int32Array
  readonly uPhase: Int8Array

  constructor(capacity = 16) {
    this.uMove = new Int32Array(capacity)
    this.uCaptured = new Int8Array(capacity)
    this.uCastle = new Int8Array(capacity)
    this.uEp = new Int16Array(capacity)
    this.uHalf = new Int16Array(capacity)
    this.uLo = new Int32Array(capacity)
    this.uHi = new Int32Array(capacity)
    this.uMg = new Int32Array(capacity)
    this.uEg = new Int32Array(capacity)
    this.uPhase = new Int8Array(capacity)
  }

  /** Puts a piece on an empty square, keeping every running sum. */
  add(s: number, code: number): void {
    this.sq[s] = code
    const i = code * 128 + s
    this.hashLo ^= Z_PIECE_LO[i] ?? 0
    this.hashHi ^= Z_PIECE_HI[i] ?? 0
    this.mg += PST_MG[i] ?? 0
    this.eg += PST_EG[i] ?? 0
    this.phase += PHASE_INC[code & 7] ?? 0
    this.counts[code] = (this.counts[code] ?? 0) + 1
    if ((code & 7) === KING) this.kings[code >> 3] = s
  }

  /** Lifts the piece off a square, keeping every running sum. */
  remove(s: number): void {
    const code = this.sq[s] ?? 0
    this.sq[s] = 0
    const i = code * 128 + s
    this.hashLo ^= Z_PIECE_LO[i] ?? 0
    this.hashHi ^= Z_PIECE_HI[i] ?? 0
    this.mg -= PST_MG[i] ?? 0
    this.eg -= PST_EG[i] ?? 0
    this.phase -= PHASE_INC[code & 7] ?? 0
    this.counts[code] = (this.counts[code] ?? 0) - 1
  }

  /**
   * Whether the en-passant square can matter: a pawn of the side to move
   * stands ready to take there. Only then is it hashed, so two positions that
   * differ by a useless ep square share a hash (repetition sees them as one).
   */
  epMatters(): boolean {
    const ep = this.ep
    if (ep < 0) return false
    const sq = this.sq
    if (this.side === WHITE) {
      return (((ep - 17) & 0x88) === 0 && sq[ep - 17] === PAWN) || (((ep - 15) & 0x88) === 0 && sq[ep - 15] === PAWN)
    }
    const bp = PAWN | BLACK_BIT
    return (((ep + 17) & 0x88) === 0 && sq[ep + 17] === bp) || (((ep + 15) & 0x88) === 0 && sq[ep + 15] === bp)
  }

  /** XORs the side, castling and ep keys in; called once after the pieces are added. */
  finishHash(): void {
    if (this.side === BLACK) {
      this.hashLo ^= Z_SIDE_LO
      this.hashHi ^= Z_SIDE_HI
    }
    this.hashLo ^= Z_CASTLE_LO[this.castle] ?? 0
    this.hashHi ^= Z_CASTLE_HI[this.castle] ?? 0
    if (this.epMatters()) {
      this.hashLo ^= Z_EP_LO[this.ep & 7] ?? 0
      this.hashHi ^= Z_EP_HI[this.ep & 7] ?? 0
    }
  }

  private push(m: number, captured: number): void {
    const n = this.n++
    this.uMove[n] = m
    this.uCaptured[n] = captured
    this.uCastle[n] = this.castle
    this.uEp[n] = this.ep
    this.uHalf[n] = this.halfmove
    this.uLo[n] = this.hashLo
    this.uHi[n] = this.hashHi
    this.uMg[n] = this.mg
    this.uEg[n] = this.eg
    this.uPhase[n] = this.phase
  }

  /** Plays a pseudo-legal move. The caller checks `leftInCheck()` and unmakes if so. */
  make(m: number): void {
    const from = mFrom(m)
    const to = mTo(m)
    const flag = mFlag(m)
    const promo = mPromo(m)
    const sq = this.sq
    const side = this.side
    const piece = sq[from] ?? 0
    const capSq = flag === FLAG_EP ? (side === WHITE ? to - 16 : to + 16) : to
    const captured = sq[capSq] ?? 0
    // Save the old state before the hash changes.
    this.push(m, captured)

    if (this.epMatters()) {
      this.hashLo ^= Z_EP_LO[this.ep & 7] ?? 0
      this.hashHi ^= Z_EP_HI[this.ep & 7] ?? 0
    }
    this.hashLo ^= Z_CASTLE_LO[this.castle] ?? 0
    this.hashHi ^= Z_CASTLE_HI[this.castle] ?? 0

    if (captured !== 0) this.remove(capSq)
    this.remove(from)
    this.add(to, promo !== 0 ? promo | (side << 3) : piece)
    if (flag === FLAG_CASTLE) {
      // The king went to g or c; its rook walks from the corner to the king's other side.
      const kingSide = (to & 7) === 6
      const rookFrom = kingSide ? to + 1 : to - 2
      const rookTo = kingSide ? to - 1 : to + 1
      this.remove(rookFrom)
      this.add(rookTo, ROOK | (side << 3))
    }

    this.castle &= (CASTLE_MASK[from] ?? 15) & (CASTLE_MASK[to] ?? 15)
    this.hashLo ^= Z_CASTLE_LO[this.castle] ?? 0
    this.hashHi ^= Z_CASTLE_HI[this.castle] ?? 0
    this.ep = flag === FLAG_DOUBLE ? (from + to) >> 1 : -1
    this.halfmove = (piece & 7) === PAWN || captured !== 0 ? 0 : this.halfmove + 1
    if (side === BLACK) this.fullmove++
    this.side = side ^ 1
    this.hashLo ^= Z_SIDE_LO
    this.hashHi ^= Z_SIDE_HI
    if (this.epMatters()) {
      this.hashLo ^= Z_EP_LO[this.ep & 7] ?? 0
      this.hashHi ^= Z_EP_HI[this.ep & 7] ?? 0
    }
  }

  /** Takes back the last `make`. */
  unmake(): void {
    const n = --this.n
    const m = this.uMove[n] ?? 0
    const from = mFrom(m)
    const to = mTo(m)
    const flag = mFlag(m)
    const promo = mPromo(m)
    const captured = this.uCaptured[n] ?? 0
    const side = this.side ^ 1
    const sq = this.sq
    const counts = this.counts
    this.side = side

    const moved = sq[to] ?? 0
    sq[to] = 0
    if (promo !== 0) {
      const pawn = PAWN | (side << 3)
      sq[from] = pawn
      counts[moved] = (counts[moved] ?? 0) - 1
      counts[pawn] = (counts[pawn] ?? 0) + 1
    } else {
      sq[from] = moved
      if ((moved & 7) === KING) this.kings[side] = from
    }
    if (captured !== 0) {
      sq[flag === FLAG_EP ? (side === WHITE ? to - 16 : to + 16) : to] = captured
      counts[captured] = (counts[captured] ?? 0) + 1
    }
    if (flag === FLAG_CASTLE) {
      const kingSide = (to & 7) === 6
      sq[kingSide ? to - 1 : to + 1] = 0
      sq[kingSide ? to + 1 : to - 2] = ROOK | (side << 3)
    }
    if (side === BLACK) this.fullmove--
    this.restore(n)
  }

  /** Passes the turn (null-move pruning): only the side, the ep square and the clock change. */
  makeNull(): void {
    this.push(0, 0)
    if (this.epMatters()) {
      this.hashLo ^= Z_EP_LO[this.ep & 7] ?? 0
      this.hashHi ^= Z_EP_HI[this.ep & 7] ?? 0
    }
    this.ep = -1
    // A pass is irreversible as far as repetition is concerned.
    this.halfmove = 0
    this.side ^= 1
    this.hashLo ^= Z_SIDE_LO
    this.hashHi ^= Z_SIDE_HI
  }

  unmakeNull(): void {
    const n = --this.n
    this.side ^= 1
    this.restore(n)
  }

  private restore(n: number): void {
    this.castle = this.uCastle[n] ?? 0
    this.ep = this.uEp[n] ?? -1
    this.halfmove = this.uHalf[n] ?? 0
    this.hashLo = this.uLo[n] ?? 0
    this.hashHi = this.uHi[n] ?? 0
    this.mg = this.uMg[n] ?? 0
    this.eg = this.uEg[n] ?? 0
    this.phase = this.uPhase[n] ?? 0
  }

  /** Whether `by` attacks square `s` (0x88). */
  attacked(s: number, by: number): boolean {
    return attackedOn(this.sq, s, by)
  }

  /** The side to move is in check. */
  inCheck(): boolean {
    return this.attacked(this.kings[this.side] ?? 0, this.side ^ 1)
  }

  /** After `make`: the side that just moved left its own king attacked (the move was illegal). */
  leftInCheck(): boolean {
    const mover = this.side ^ 1
    return this.attacked(this.kings[mover] ?? 0, this.side)
  }
}
