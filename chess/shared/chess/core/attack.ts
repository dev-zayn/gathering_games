// Attack detection on the 0x88 board: looks outward from the square for each
// kind of attacker (pawn, knight, king, then along the rays), which needs no
// piece lists and stops at the first attacker found.

import {
  BISHOP,
  BLACK_BIT,
  DIAGONALS,
  KING,
  KING_DIRS,
  KNIGHT,
  KNIGHT_DIRS,
  ORTHOGONALS,
  PAWN,
  QUEEN,
  ROOK,
  WHITE,
} from './consts'

/** Whether side `by` attacks 0x88 square `s` on board `sq`. */
export function attackedOn(sq: Int8Array, s: number, by: number): boolean {
  const c = by << 3
  if (by === WHITE) {
    if ((((s - 15) & 0x88) === 0 && sq[s - 15] === PAWN) || (((s - 17) & 0x88) === 0 && sq[s - 17] === PAWN)) return true
  } else {
    const bp = PAWN | BLACK_BIT
    if ((((s + 15) & 0x88) === 0 && sq[s + 15] === bp) || (((s + 17) & 0x88) === 0 && sq[s + 17] === bp)) return true
  }
  const knight = KNIGHT | c
  for (const d of KNIGHT_DIRS) {
    const t = s + d
    if ((t & 0x88) === 0 && sq[t] === knight) return true
  }
  const king = KING | c
  for (const d of KING_DIRS) {
    const t = s + d
    if ((t & 0x88) === 0 && sq[t] === king) return true
  }
  const queen = QUEEN | c
  const bishop = BISHOP | c
  for (const d of DIAGONALS) {
    for (let t = s + d; (t & 0x88) === 0; t += d) {
      const p = sq[t] ?? 0
      if (p !== 0) {
        if (p === bishop || p === queen) return true
        break
      }
    }
  }
  const rook = ROOK | c
  for (const d of ORTHOGONALS) {
    for (let t = s + d; (t & 0x88) === 0; t += d) {
      const p = sq[t] ?? 0
      if (p !== 0) {
        if (p === rook || p === queen) return true
        break
      }
    }
  }
  return false
}
