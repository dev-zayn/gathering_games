// The computer player's judgement of a quiet position, in centipawns from the
// side to move's view. The board already carries the tapered material and
// piece-square sums; this adds what those tables cannot see: pawn structure,
// the bishop pair, rooks on open files, the king's pawn shield, and, when one
// side is a rook or more up with nothing left to defend, a push of the bare
// king toward the edge so the search can find the mate.

import type { Board } from '../core/board'
import { BISHOP, BLACK_BIT, KNIGHT, PAWN, QUEEN, ROOK, WHITE } from '../core/consts'
import { PHASE_MAX } from '../core/pst'

const PASSED_MG = [0, 5, 10, 15, 25, 40, 60, 0]
const PASSED_EG = [0, 10, 15, 25, 45, 70, 110, 0]
const DOUBLED_MG = 10
const DOUBLED_EG = 20
const ISOLATED_MG = 10
const ISOLATED_EG = 14
const BISHOP_PAIR_MG = 30
const BISHOP_PAIR_EG = 50
const ROOK_OPEN_MG = 25
const ROOK_OPEN_EG = 10
const ROOK_HALF_MG = 12
const ROOK_HALF_EG = 6
const TEMPO = 10

// Scratch space reused by every call (the search is single-threaded).
const wCount = new Int8Array(8) // pawns per file
const bCount = new Int8Array(8)
const lowestWhite = new Int8Array(8) // lowest rank of a white pawn per file (8 = none)
const highestBlack = new Int8Array(8) // highest rank of a black pawn per file (-1 = none)
const wPawns = new Int16Array(64)
const bPawns = new Int16Array(64)
const wRooks = new Int16Array(64)
const bRooks = new Int16Array(64)

/** Non-pawn material in simple centipawns, for the endgame rules. */
function heavy(c: Int8Array, side: number): number {
  const o = side << 3
  return (
    300 * ((c[KNIGHT | o] ?? 0) + (c[BISHOP | o] ?? 0)) + 500 * (c[ROOK | o] ?? 0) + 900 * (c[QUEEN | o] ?? 0)
  )
}

/** Neither side can possibly mate: no pawns, rooks or queens and at most one minor piece. */
export function deadDraw(b: Board): boolean {
  const c = b.counts
  if ((c[PAWN] ?? 0) + (c[PAWN | BLACK_BIT] ?? 0) !== 0) return false
  if ((c[ROOK] ?? 0) + (c[ROOK | BLACK_BIT] ?? 0) + (c[QUEEN] ?? 0) + (c[QUEEN | BLACK_BIT] ?? 0) !== 0) return false
  const minors = (c[KNIGHT] ?? 0) + (c[KNIGHT | BLACK_BIT] ?? 0) + (c[BISHOP] ?? 0) + (c[BISHOP | BLACK_BIT] ?? 0)
  return minors <= 1
}

/** Whether `side` has a piece besides pawns and king (null-move pruning is unsafe without). */
export function hasPieces(b: Board, side: number): boolean {
  return heavy(b.counts, side) > 0
}

const centreDistance = (s: number): number => {
  const f = s & 7
  const r = s >> 4
  return Math.max(3 - f, f - 4) + Math.max(3 - r, r - 4)
}

const kingDistance = (a: number, b: number): number => Math.abs((a & 7) - (b & 7)) + Math.abs((a >> 4) - (b >> 4))

/** Pawns in front of a king still on its own first two ranks: a shield, or open files to attack down. */
function shield(b: Board, side: number): number {
  const k = b.kings[side] ?? 0
  const rank = k >> 4
  if ((side === WHITE ? rank : 7 - rank) > 1) return 0
  const up = side === WHITE ? 16 : -16
  const own = PAWN | (side << 3)
  const counts = side === WHITE ? wCount : bCount
  const kf = k & 7
  let score = 0
  for (let f = Math.max(0, kf - 1); f <= Math.min(7, kf + 1); f++) {
    const s = k - kf + f + up
    if (b.sq[s] === own) score += 12
    else if (b.sq[s + up] === own) score += 6
    else score -= (counts[f] ?? 0) > 0 ? 6 : 20
  }
  return score
}

export function evaluate(b: Board): number {
  if (deadDraw(b)) return 0
  const sq = b.sq
  let mg = b.mg
  let eg = b.eg

  wCount.fill(0)
  bCount.fill(0)
  lowestWhite.fill(8)
  highestBlack.fill(-1)
  let nwp = 0
  let nbp = 0
  let nwr = 0
  let nbr = 0

  for (let s = 0; s < 120; s++) {
    if ((s & 0x88) !== 0) {
      s += 7
      continue
    }
    const p = sq[s] ?? 0
    if (p === 0) continue
    const f = s & 7
    const r = s >> 4
    if (p === PAWN) {
      wPawns[nwp++] = s
      wCount[f] = (wCount[f] ?? 0) + 1
      if (r < (lowestWhite[f] ?? 8)) lowestWhite[f] = r
    } else if (p === (PAWN | BLACK_BIT)) {
      bPawns[nbp++] = s
      bCount[f] = (bCount[f] ?? 0) + 1
      if (r > (highestBlack[f] ?? -1)) highestBlack[f] = r
    } else if (p === ROOK) wRooks[nwr++] = s
    else if (p === (ROOK | BLACK_BIT)) bRooks[nbr++] = s
  }

  // Pawn structure. A white pawn is passed when no black pawn stands ahead of it on its file or beside it.
  for (let i = 0; i < nwp; i++) {
    const s = wPawns[i] ?? 0
    const f = s & 7
    const r = s >> 4
    let passed = true
    for (let g = Math.max(0, f - 1); g <= Math.min(7, f + 1); g++) if ((highestBlack[g] ?? -1) > r) passed = false
    if (passed) {
      mg += PASSED_MG[r] ?? 0
      eg += PASSED_EG[r] ?? 0
    }
    if ((f === 0 || wCount[f - 1] === 0) && (f === 7 || wCount[f + 1] === 0)) {
      mg -= ISOLATED_MG
      eg -= ISOLATED_EG
    }
  }
  for (let i = 0; i < nbp; i++) {
    const s = bPawns[i] ?? 0
    const f = s & 7
    const r = s >> 4
    let passed = true
    for (let g = Math.max(0, f - 1); g <= Math.min(7, f + 1); g++) if ((lowestWhite[g] ?? 8) < r) passed = false
    if (passed) {
      mg -= PASSED_MG[7 - r] ?? 0
      eg -= PASSED_EG[7 - r] ?? 0
    }
    if ((f === 0 || bCount[f - 1] === 0) && (f === 7 || bCount[f + 1] === 0)) {
      mg += ISOLATED_MG
      eg += ISOLATED_EG
    }
  }
  for (let f = 0; f < 8; f++) {
    const wd = (wCount[f] ?? 0) - 1
    const bd = (bCount[f] ?? 0) - 1
    if (wd > 0) {
      mg -= DOUBLED_MG * wd
      eg -= DOUBLED_EG * wd
    }
    if (bd > 0) {
      mg += DOUBLED_MG * bd
      eg += DOUBLED_EG * bd
    }
  }

  // Rooks like files without their own pawns, more so without any.
  for (let i = 0; i < nwr; i++) {
    const f = (wRooks[i] ?? 0) & 7
    if (wCount[f] === 0) {
      mg += bCount[f] === 0 ? ROOK_OPEN_MG : ROOK_HALF_MG
      eg += bCount[f] === 0 ? ROOK_OPEN_EG : ROOK_HALF_EG
    }
  }
  for (let i = 0; i < nbr; i++) {
    const f = (bRooks[i] ?? 0) & 7
    if (bCount[f] === 0) {
      mg -= wCount[f] === 0 ? ROOK_OPEN_MG : ROOK_HALF_MG
      eg -= wCount[f] === 0 ? ROOK_OPEN_EG : ROOK_HALF_EG
    }
  }

  const c = b.counts
  if ((c[BISHOP] ?? 0) >= 2) {
    mg += BISHOP_PAIR_MG
    eg += BISHOP_PAIR_EG
  }
  if ((c[BISHOP | BLACK_BIT] ?? 0) >= 2) {
    mg -= BISHOP_PAIR_MG
    eg -= BISHOP_PAIR_EG
  }

  // The king's shield matters while the enemy queen is on.
  if ((c[QUEEN | BLACK_BIT] ?? 0) > 0) mg += shield(b, 0)
  if ((c[QUEEN] ?? 0) > 0) mg -= shield(b, 1)

  const phase = Math.min(b.phase, PHASE_MAX)
  let score = Math.trunc((mg * phase + eg * (PHASE_MAX - phase)) / PHASE_MAX)
  score = endgame(b, score, nwp, nbp)
  return (b.side === WHITE ? score : -score) + TEMPO
}

/** Mop-up for a won ending, and a damper where the side ahead has too little to win. */
function endgame(b: Board, score: number, whitePawns: number, blackPawns: number): number {
  const wHeavy = heavy(b.counts, 0)
  const bHeavy = heavy(b.counts, 1)
  const strong = score > 0 ? 0 : 1
  const strongHeavy = strong === 0 ? wHeavy : bHeavy
  const weakHeavy = strong === 0 ? bHeavy : wHeavy
  const strongPawns = strong === 0 ? whitePawns : blackPawns
  const weakPawns = strong === 0 ? blackPawns : whitePawns
  const sign = strong === 0 ? 1 : -1

  if (strongPawns === 0) {
    // A minor piece up and no pawns is rarely a win (KN v K, KB v KP, KR v KB); two knights cannot force mate.
    if (strongHeavy <= 600 && strongHeavy - weakHeavy < 400) return Math.trunc(score / 4)
    const knights = b.counts[KNIGHT | (strong << 3)] ?? 0
    if (strongHeavy === 600 && knights === 2 && weakHeavy === 0) return Math.trunc(score / 8)
  }

  if (weakPawns === 0 && weakHeavy <= 300 && strongHeavy - weakHeavy >= 400) {
    const weakKing = b.kings[strong ^ 1] ?? 0
    const strongKing = b.kings[strong] ?? 0
    const push = 10 * centreDistance(weakKing) + 4 * (14 - kingDistance(weakKing, strongKing))
    return score + sign * push
  }
  return score
}
