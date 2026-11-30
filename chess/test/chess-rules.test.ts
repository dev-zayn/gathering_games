// The rules as the game sees them: FEN, SAN, playing moves, the result of a
// position, repetition keys and material. Plus the inner board's running
// sums (hash, evaluation) checked against a fresh load after every move.

import { describe, expect, test } from 'bun:test'
import {
  START_FEN,
  attacked,
  capturedPieces,
  findMove,
  hasMatingMaterial,
  inCheck,
  legalMoves,
  material,
  movesFrom,
  parseFen,
  parseSquare,
  play,
  repetitionKey,
  squareName,
  status,
  toFen,
} from '../shared/chess'
import type { Position, Status } from '../shared/chess'
import { boardFrom, positionOf } from '../shared/chess/core/convert'
import { legalList } from '../shared/chess/core/gen'

const sq = (name: string): number => {
  const s = parseSquare(name)
  if (s === null) throw new Error(name)
  return s
}

const sans = (fen: string): string[] => legalMoves(parseFen(fen)).map((m) => m.san)

const playAll = (fen: string, moves: string[]): Position => moves.reduce((p, m) => play(p, m), parseFen(fen))

describe('squares', () => {
  test('names and numbers', () => {
    expect(squareName(0)).toBe('a1')
    expect(squareName(28)).toBe('e4')
    expect(squareName(63)).toBe('h8')
    expect(parseSquare('e4')).toBe(28)
    expect(parseSquare('i1')).toBeNull()
    expect(parseSquare('a9')).toBeNull()
    expect(parseSquare('e44')).toBeNull()
  })
})

describe('FEN', () => {
  const fens = [
    START_FEN,
    'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',
    '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',
    'rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8',
    'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3',
    '8/8/8/4k3/8/8/8/R3K3 b Q - 57 80',
  ]
  test.each(fens)('round trip %s', (fen) => {
    expect(toFen(parseFen(fen))).toBe(fen)
  })

  test('reads the pieces', () => {
    const p = parseFen(START_FEN)
    expect(p.board[sq('e1')]).toEqual({ type: 'k', color: 'w' })
    expect(p.board[sq('d8')]).toEqual({ type: 'q', color: 'b' })
    expect(p.board[sq('e4')]).toBeNull()
    expect(p.turn).toBe('w')
    expect(p.castling).toEqual({ wk: true, wq: true, bk: true, bq: true })
    expect(p.ep).toBeNull()
  })

  test.each([
    '',
    'hello world',
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP w KQkq - 0 1',
    'rnbqkbnr/pppppppp/9/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBN w KQkq - 0 1',
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQXBNR w KQkq - 0 1',
    'rnbq1bnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    'rnbqkbnP/pppppppp/8/8/8/8/PPPPPPP1/RNBQKBNR w KQkq - 0 1',
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR x KQkq - 0 1',
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkx - 0 1',
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq e9 0 1',
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - x 1',
    // Black to move while White's king is in check: impossible.
    '4k3/8/8/8/8/8/8/r3K3 b - - 0 1',
  ])('throws on garbage: %s', (fen) => {
    expect(() => parseFen(fen)).toThrow()
  })

  test('tidies stale castling rights and impossible en-passant squares', () => {
    const p = parseFen('4k3/8/8/8/8/8/8/4K2R w KQkq e6 0 1')
    expect(p.castling).toEqual({ wk: true, wq: false, bk: false, bq: false })
    expect(p.ep).toBeNull()
  })
})

describe('legal moves and SAN', () => {
  test('start position', () => {
    const moves = legalMoves(parseFen(START_FEN))
    expect(moves).toHaveLength(20)
    const e4 = moves.find((m) => m.uci === 'e2e4')
    expect(e4).toMatchObject({ from: sq('e2'), to: sq('e4'), piece: 'p', color: 'w', san: 'e4', check: false, mate: false })
    expect(movesFrom(parseFen(START_FEN), sq('g1')).map((m) => m.san).sort()).toEqual(['Nf3', 'Nh3'])
    expect(movesFrom(parseFen(START_FEN), sq('e7'))).toEqual([])
  })

  test('two knights: by file', () => {
    const list = sans('4k3/8/8/8/8/5N2/8/1N2K3 w - - 0 1')
    expect(list).toContain('Nbd2')
    expect(list).toContain('Nfd2')
    expect(list).toContain('Nc3')
  })

  test('two rooks on a file: by rank', () => {
    const list = sans('4k3/8/8/R7/8/8/8/R3K3 w - - 0 1')
    expect(list).toContain('R1a3')
    expect(list).toContain('R5a3')
    expect(list).toContain('Rb1')
  })

  test('three queens: by file, by rank, by both', () => {
    const list = sans('6k1/8/8/8/8/Q7/8/Q1Q4K w - - 0 1')
    expect(list).toContain('Qa1b2')
    expect(list).toContain('Qcb2')
    expect(list).toContain('Q3b2')
  })

  test('castling both ways, and what it does', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1'
    const moves = legalMoves(parseFen(fen))
    expect(moves.find((m) => m.san === 'O-O')).toMatchObject({ uci: 'e1g1', castle: 'k', piece: 'k' })
    expect(moves.find((m) => m.san === 'O-O-O')).toMatchObject({ uci: 'e1c1', castle: 'q' })
    const after = play(parseFen(fen), 'O-O')
    expect(after.board[sq('g1')]).toEqual({ type: 'k', color: 'w' })
    expect(after.board[sq('f1')]).toEqual({ type: 'r', color: 'w' })
    expect(after.board[sq('h1')]).toBeNull()
    expect(after.castling).toEqual({ wk: false, wq: false, bk: true, bq: true })
    const long = play(after, 'e8c8')
    expect(long.board[sq('d8')]).toEqual({ type: 'r', color: 'b' })
    expect(long.board[sq('a8')]).toBeNull()
  })

  test('no castling out of, through, or into check', () => {
    // A rook on e2 checks the king: no castling at all.
    expect(sans('r3k2r/8/8/8/8/8/4r3/R3K2R w KQkq - 0 1').filter((s) => s.startsWith('O-O'))).toEqual([])
    // A rook on f8 guards f1: no short castling; long is fine.
    const through = sans('2k2r2/8/8/8/8/8/8/R3K2R w KQ - 0 1')
    expect(through).not.toContain('O-O')
    expect(through).toContain('O-O-O')
    // A rook on g8 guards g1: no short castling.
    expect(sans('2k3r1/8/8/8/8/8/8/R3K2R w KQ - 0 1')).not.toContain('O-O')
    // b1 attacked does not stop long castling (the king never crosses it).
    expect(sans('1r2k3/8/8/8/8/8/8/R3K2R w KQ - 0 1')).toContain('O-O-O')
  })

  test('capturing a rook on its home square takes away that castling right', () => {
    const p = play(parseFen('r3k2r/8/8/8/8/8/6B1/R3K2R w KQkq - 0 1'), 'Bxa8')
    expect(p.castling).toEqual({ wk: true, wq: true, bk: true, bq: false })
  })

  test('promotion: all four, with check', () => {
    const fen = '8/4P3/8/8/k7/8/8/4K3 w - - 0 1'
    const promos = legalMoves(parseFen(fen)).filter((m) => m.promotion)
    expect(promos.map((m) => m.san).sort()).toEqual(['e8=B+', 'e8=N', 'e8=Q+', 'e8=R'])
    expect(promos.find((m) => m.promotion === 'q')).toMatchObject({ uci: 'e7e8q', check: true, mate: false })
    expect(play(parseFen(fen), 'e7e8n').board[sq('e8')]).toEqual({ type: 'n', color: 'w' })
  })

  test("Fool's mate ends with #", () => {
    const p = playAll(START_FEN, ['f3', 'e5', 'g4'])
    const mate = legalMoves(p).find((m) => m.san === 'Qh4#')
    expect(mate).toMatchObject({ check: true, mate: true, uci: 'd8h4' })
    const end = play(p, 'Qh4#')
    expect(status(end)).toBe('mate')
    expect(inCheck(end)).toBe(true)
    expect(legalMoves(end)).toEqual([])
  })

  test('en passant: exd6', () => {
    const fen = 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3'
    const ep = legalMoves(parseFen(fen)).find((m) => m.san === 'exd6')
    expect(ep).toMatchObject({ uci: 'e5d6', enPassant: true, captured: 'p' })
    expect(sans(fen)).not.toContain('exf6')
    const after = play(parseFen(fen), 'exd6')
    expect(after.board[sq('d5')]).toBeNull()
    expect(after.board[sq('d6')]).toEqual({ type: 'p', color: 'w' })
    expect(after.halfmove).toBe(0)
  })

  test('en passant is refused when it would bare the king along the rank', () => {
    const fen = '8/8/8/KPp4r/8/8/8/7k w - c6 0 2'
    expect(sans(fen)).not.toContain('bxc6')
    expect(sans(fen)).toContain('b6')
  })

  test('a pinned piece cannot move off the pin', () => {
    // The knight on e2 is pinned to the king by the rook on e8.
    expect(movesFrom(parseFen('4r2k/8/8/8/8/8/4N3/4K3 w - - 0 1'), sq('e2'))).toEqual([])
  })
})

describe('findMove and play', () => {
  const start = parseFen(START_FEN)

  test('UCI and SAN', () => {
    expect(findMove(start, 'e2e4')?.san).toBe('e4')
    expect(findMove(start, 'Nf3')?.uci).toBe('g1f3')
    expect(findMove(start, 'Ngf3')?.uci).toBe('g1f3')
    expect(findMove(start, 'e5')).toBeNull()
    expect(findMove(start, 'Nf6')).toBeNull()
    expect(findMove(start, 'xyz')).toBeNull()
    const p = playAll(START_FEN, ['e4', 'd5'])
    expect(findMove(p, 'exd5')?.uci).toBe('e4d5')
    // "d5" is not a pawn capture.
    expect(findMove(p, 'd5')).toBeNull()
  })

  test('castling, promotion and check marks, tolerant of +/#', () => {
    const castle = parseFen('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1')
    expect(findMove(castle, 'O-O')?.uci).toBe('e1g1')
    expect(findMove(castle, '0-0-0')?.uci).toBe('e1c1')
    expect(findMove(castle, 'e1g1')?.san).toBe('O-O')
    const promo = parseFen('8/4P3/8/8/k7/8/8/4K3 w - - 0 1')
    expect(findMove(promo, 'e8=Q+')?.uci).toBe('e7e8q')
    expect(findMove(promo, 'e8=Q')?.uci).toBe('e7e8q')
    expect(findMove(promo, 'e8Q')?.uci).toBe('e7e8q')
    expect(findMove(promo, 'e7e8r')?.san).toBe('e8=R')
    // A promotion must say what it promotes to.
    expect(findMove(promo, 'e8')).toBeNull()
    expect(findMove(promo, 'e7e8')).toBeNull()
    const fool = playAll(START_FEN, ['f3', 'e5', 'g4'])
    expect(findMove(fool, 'Qh4')?.mate).toBe(true)
    expect(findMove(fool, 'Qh4+')?.san).toBe('Qh4#')
  })

  test('ambiguous SAN is refused, disambiguated SAN is found', () => {
    const p = parseFen('4k3/8/8/8/8/5N2/8/1N2K3 w - - 0 1')
    expect(findMove(p, 'Nd2')).toBeNull()
    expect(findMove(p, 'Nbd2')?.uci).toBe('b1d2')
    expect(findMove(p, 'N3d2')?.uci).toBe('f3d2')
  })

  test('play never mutates its input', () => {
    const p = parseFen('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1')
    const before = JSON.stringify(p)
    for (const m of legalMoves(p)) play(p, m)
    expect(JSON.stringify(p)).toBe(before)
  })

  test('play takes a Move object, updates the clocks and the ep square', () => {
    const e4 = legalMoves(start).find((m) => m.uci === 'e2e4')
    if (!e4) throw new Error('no e4')
    const p = play(start, e4)
    expect(p.turn).toBe('b')
    expect(p.ep).toBe(sq('e3'))
    expect(p.halfmove).toBe(0)
    expect(p.fullmove).toBe(1)
    const q = play(play(p, 'Nf6'), 'Nc3')
    expect(q.ep).toBeNull()
    expect(q.halfmove).toBe(2)
    expect(q.fullmove).toBe(2)
    expect(JSON.parse(JSON.stringify(q))).toEqual(q)
  })

  test('play throws on an illegal move', () => {
    expect(() => play(start, 'e2e5')).toThrow()
    expect(() => play(start, 'Ke2')).toThrow()
    expect(() => play(parseFen('4r2k/8/8/8/8/8/4N3/4K3 w - - 0 1'), 'Nc3')).toThrow()
  })
})

const STATUS_CASES: [string, Status][] = [
  ['rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3', 'mate'],
  ['7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', 'stalemate'],
  ['8/8/8/4k3/8/8/8/4K3 w - - 0 1', 'material'],
  ['8/8/8/4k3/8/8/8/4KN2 w - - 0 1', 'material'],
  ['8/8/8/4k3/8/8/8/2B1K3 b - - 0 1', 'material'],
  ['5b2/8/8/4k3/8/8/8/2B1K3 w - - 0 1', 'material'],
  ['2b5/8/8/4k3/8/8/8/2B1K3 w - - 0 1', 'play'],
  ['8/8/8/4k3/8/8/8/1N2KN2 w - - 0 1', 'play'],
  ['8/8/8/4k3/8/8/8/R3K3 w - - 100 80', 'fifty'],
  ['8/8/8/4k3/8/8/8/R3K3 w - - 99 80', 'play'],
  [START_FEN, 'play'],
]

describe('status', () => {
  test.each(STATUS_CASES)('%s is %s', (fen, want) => {
    expect(status(parseFen(fen))).toBe(want)
  })

  test('mate beats the fifty-move rule', () => {
    expect(status(parseFen('rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 100 3'))).toBe('mate')
  })

  test('hasMatingMaterial', () => {
    const has = (fen: string, side: 'w' | 'b'): boolean => hasMatingMaterial(parseFen(fen), side)
    expect(has('8/8/8/4k3/8/8/8/R3K3 w - - 0 1', 'w')).toBe(true)
    expect(has('8/8/8/4k3/8/8/8/R3K3 w - - 0 1', 'b')).toBe(false)
    expect(has('8/8/8/4k3/8/8/8/4KN2 w - - 0 1', 'w')).toBe(false)
    expect(has('8/8/8/4k3/8/8/8/1N2KN2 w - - 0 1', 'w')).toBe(true)
    // c1 and d2 are both dark; c1 and e2 are not.
    expect(has('8/8/8/4k3/8/8/3B4/2B1K3 w - - 0 1', 'w')).toBe(false)
    expect(has('8/8/8/4k3/8/8/4B3/2B1K3 w - - 0 1', 'w')).toBe(true)
    expect(has('8/8/8/4k3/8/8/4P3/4K3 w - - 0 1', 'w')).toBe(true)
    expect(has('8/8/8/4k3/8/8/8/2BNK3 w - - 0 1', 'w')).toBe(true)
  })

  test('check and attacks', () => {
    const p = parseFen(START_FEN)
    expect(inCheck(p)).toBe(false)
    expect(attacked(p, sq('f3'), 'w')).toBe(true)
    expect(attacked(p, sq('e4'), 'w')).toBe(false)
    expect(attacked(p, sq('f6'), 'b')).toBe(true)
    expect(inCheck(parseFen('4k3/8/8/8/8/8/8/r3K3 w - - 0 1'))).toBe(true)
  })
})

describe('repetitionKey', () => {
  test('ignores an en-passant square no pawn can take', () => {
    const p = play(parseFen(START_FEN), 'e4')
    expect(p.ep).toBe(sq('e3'))
    expect(repetitionKey(p)).toBe('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -')
    expect(repetitionKey(p)).toBe(repetitionKey(parseFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1')))
  })

  test('keeps it when the capture is legal, drops it when a pin forbids it', () => {
    expect(repetitionKey(parseFen('rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3'))).toEndWith(' d6')
    expect(repetitionKey(parseFen('8/8/8/KPp4r/8/8/8/7k w - c6 0 2'))).toEndWith(' -')
  })

  test('the same position by another road has the same key; clocks do not count', () => {
    const a = playAll(START_FEN, ['Nf3', 'Nf6', 'Ng1', 'Ng8'])
    expect(repetitionKey(a)).toBe(repetitionKey(parseFen(START_FEN)))
    expect(a.halfmove).toBe(4)
    const lostRights = playAll(START_FEN, ['e4', 'e5', 'Ke2', 'Ke7', 'Ke1', 'Ke8'])
    expect(repetitionKey(lostRights)).not.toBe(repetitionKey(playAll(START_FEN, ['e4', 'e5'])))
  })
})

describe('material', () => {
  test('start and after captures', () => {
    expect(material(parseFen(START_FEN))).toEqual({ w: 39, b: 39 })
    expect(capturedPieces(parseFen(START_FEN))).toEqual({ w: [], b: [] })
    const p = playAll(START_FEN, ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qxa2', 'Rxa2'])
    expect(material(p)).toEqual({ w: 37, b: 29 })
    expect(capturedPieces(p)).toEqual({ w: ['p', 'p'], b: ['q', 'p'] })
  })

  test('a promoted pawn never makes a negative count', () => {
    const p = parseFen('4k3/8/8/8/8/8/8/QQ2K3 w - - 0 1')
    expect(capturedPieces(p).w).toEqual(['r', 'r', 'b', 'b', 'n', 'n', 'p', 'p', 'p', 'p', 'p', 'p', 'p'])
  })
})

describe('the inner board', () => {
  // A seeded generator, so a failure replays.
  const rng = (seed: number) => () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  test('hash and evaluation sums match a fresh load after every make and unmake', () => {
    const rand = rng(7)
    const starts = [
      START_FEN,
      'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',
      'rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8',
      '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',
    ]
    for (const fen of starts) {
      for (let game = 0; game < 10; game++) {
        const b = boardFrom(parseFen(fen), 200)
        for (let ply = 0; ply < 80; ply++) {
          const legal = legalList(b)
          if (legal.length === 0) break
          b.make(legal[Math.floor(rand() * legal.length)] ?? 0)
          const fresh = boardFrom(positionOf(b))
          expect([b.hashLo, b.hashHi, b.mg, b.eg, b.phase]).toEqual([
            fresh.hashLo,
            fresh.hashHi,
            fresh.mg,
            fresh.eg,
            fresh.phase,
          ])
          expect(Array.from(b.counts)).toEqual(Array.from(fresh.counts))
        }
        const before = toFen(positionOf(b))
        const legal = legalList(b)
        for (const m of legal) {
          b.make(m)
          b.unmake()
        }
        expect(toFen(positionOf(b))).toBe(before)
      }
    }
  })
})
