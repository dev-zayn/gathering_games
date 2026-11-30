// Perft: counting every leaf of the legal move tree and comparing with the
// published numbers is the standard proof that a move generator is right,
// castling, en passant, promotions and pins included.

import { describe, expect, test } from 'bun:test'
import { START_FEN, parseFen, perft } from '../shared/chess'

const CASES: [name: string, fen: string, counts: number[]][] = [
  ['start', START_FEN, [20, 400, 8902, 197281]],
  ['kiwipete', 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', [48, 2039, 97862]],
  ['position 3', '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812, 43238]],
  ['position 4', 'r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', [6, 264, 9467]],
  ['position 5', 'rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', [44, 1486, 62379]],
  // The mirror of position 4: the same counts with the colours swapped.
  ['position 4 mirrored', 'r2q1rk1/pP1p2pp/Q4n2/bbp1p3/Np6/1B3NBn/pPPP1PPP/R3K2R b KQ - 0 1', [6, 264, 9467]],
]

describe('perft', () => {
  for (const [name, fen, counts] of CASES) {
    counts.forEach((want, i) => {
      test(`${name} depth ${String(i + 1)}`, () => {
        expect(perft(parseFen(fen), i + 1)).toBe(want)
      })
    })
  }

  test('depth 0 is the position itself', () => {
    expect(perft(parseFen(START_FEN), 0)).toBe(1)
  })
})
