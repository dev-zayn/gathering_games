// Zobrist keys: every (piece, square), the side to move, each castling-rights
// set and each en-passant file gets a random 64-bit key, kept as two 32-bit
// halves (lo indexes the transposition table, hi confirms the hit). A fixed
// seed keeps hashes the same from run to run, so a test can rely on them.

import { MAX_PIECE_CODE } from './consts'

let state = 0x2545f491

function next32(): number {
  // xorshift32: tiny, fast, and plenty for hash keys.
  state ^= state << 13
  state ^= state >>> 17
  state ^= state << 5
  return state | 0
}

function fill(n: number): Int32Array {
  const a = new Int32Array(n)
  for (let i = 0; i < n; i++) a[i] = next32()
  return a
}

/** Indexed by pieceCode * 128 + square (0x88). */
export const Z_PIECE_LO = fill(MAX_PIECE_CODE * 128)
export const Z_PIECE_HI = fill(MAX_PIECE_CODE * 128)
export const Z_CASTLE_LO = fill(16)
export const Z_CASTLE_HI = fill(16)
export const Z_EP_LO = fill(8)
export const Z_EP_HI = fill(8)
export const Z_SIDE_LO = next32()
export const Z_SIDE_HI = next32()
