// The computer player: legal at every level, never blind to a mate in one,
// takes what is left hanging, mates with K+Q and K+R, keeps to its time, and
// uses repetition the way a player would (avoid it when winning, seek it when
// losing).

import { describe, expect, setDefaultTimeout, test } from 'bun:test'
import { START_FEN, bestMove, botMove, legalMoves, parseFen, play, repetitionKey, status } from '../shared/chess'
import type { Level, Move, Position } from '../shared/chess'
import type { Board } from '../shared/chess/core/board'
import { boardFrom } from '../shared/chess/core/convert'
import { legalList } from '../shared/chess/core/gen'

/** mulberry32: a seeded [0, 1) source, so every run plays the same games. */
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

// Searches run on the wall clock: leave slow machines room.
setDefaultTimeout(20_000)

const LEVELS: Level[] = ['easy', 'medium', 'hard']

const isLegal = (p: Position, m: Move | null): boolean => m !== null && legalMoves(p).some((x) => x.uci === m.uci)

/** Brute force, no pruning: can the side to move force mate within n of its moves? */
function forcesMate(b: Board, n: number): boolean {
  for (const m of legalList(b)) {
    b.make(m)
    const replies = legalList(b)
    let ok: boolean
    if (replies.length === 0) ok = b.inCheck()
    else if (n === 1) ok = false
    else
      ok = replies.every((r) => {
        b.make(r)
        const x = forcesMate(b, n - 1)
        b.unmake()
        return x
      })
    b.unmake()
    if (ok) return true
  }
  return false
}

const MATE_IN_ONE = [
  ['6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', 'back rank'],
  ['r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', "scholar's"],
  ['rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', "fool's"],
  ['6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', 'smothered'],
] as const

describe('every level', () => {
  const positions = [
    START_FEN,
    'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',
    'rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8',
    '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',
    '8/4P3/8/8/k7/8/8/4K3 w - - 0 1',
    // One legal move only: the king steps out of check to h2.
    '8/8/8/8/8/8/5k2/r6K w - - 0 1',
  ]

  test('always returns a legal move', () => {
    for (const fen of positions) {
      const p = parseFen(fen)
      for (const level of LEVELS) {
        for (let seed = 1; seed <= 3; seed++) {
          const m = botMove(p, { level, rand: rng(seed), timeMs: 40 })
          expect(isLegal(p, m)).toBe(true)
        }
      }
    }
  })

  test('returns null when there is no move', () => {
    for (const fen of ['7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', 'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3']) {
      for (const level of LEVELS) expect(botMove(parseFen(fen), { level, rand: rng(1), timeMs: 20 })).toBeNull()
      expect(bestMove(parseFen(fen), { timeMs: 20 })).toBeNull()
    }
  })

  for (const [fen, name] of MATE_IN_ONE) {
    test(`takes the mate in one (${name})`, () => {
      const p = parseFen(fen)
      for (let seed = 1; seed <= 60; seed++) {
        expect(botMove(p, { level: 'easy', rand: rng(seed) })?.mate).toBe(true)
      }
      for (let seed = 1; seed <= 3; seed++) {
        expect(botMove(p, { level: 'medium', rand: rng(seed), timeMs: 100 })?.mate).toBe(true)
        expect(botMove(p, { level: 'hard', rand: rng(seed), timeMs: 100 })?.mate).toBe(true)
      }
    })
  }

  test('varies its opening', () => {
    const p = parseFen(START_FEN)
    for (const level of LEVELS) {
      const firsts = new Set<string>()
      for (let seed = 1; seed <= 16; seed++) {
        firsts.add(botMove(p, { level, rand: rng(seed), timeMs: 120 })?.san ?? '')
      }
      expect(firsts.size).toBeGreaterThan(1)
    }
  })
})

describe('easy', () => {
  test('keeps its queen when a pawn attacks it (well over 3 times in 4)', () => {
    const p = parseFen('4k3/8/8/4p3/3Q4/8/8/4K3 w - - 0 1')
    let lost = 0
    for (let seed = 1; seed <= 60; seed++) {
      const m = botMove(p, { level: 'easy', rand: rng(seed) })
      if (!m) throw new Error('no move')
      if (legalMoves(play(p, m)).some((x) => x.captured === 'q')) lost++
    }
    expect(lost).toBeLessThanOrEqual(15)
  })

  test('does not walk its queen into a capture in a middlegame', () => {
    // The queen on f3 has many squares, several of them covered by Black.
    const p = parseFen('r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1Q2/PPP2PPP/R1B1K1NR w KQkq - 0 6')
    let lost = 0
    for (let seed = 1; seed <= 60; seed++) {
      const m = botMove(p, { level: 'easy', rand: rng(seed) })
      if (!m) throw new Error('no move')
      const after = play(p, m)
      // Lost: Black takes the queen and is still ahead by most of it after the best reply.
      const take = legalMoves(after).find((x) => x.captured === 'q')
      if (take && (bestMove(play(after, take), { timeMs: 50, maxDepth: 3 })?.score ?? 0) < -500) lost++
    }
    expect(lost).toBeLessThanOrEqual(15)
  })

  test('usually takes a free pawn, sometimes does not notice it', () => {
    // Nothing guards the pawn on d5.
    const p = parseFen('4k3/8/8/3p4/8/2N5/5PPP/6K1 w - - 0 30')
    const seen = new Set<string>()
    let took = 0
    for (let seed = 1; seed <= 40; seed++) {
      const m = botMove(p, { level: 'easy', rand: rng(seed) })
      seen.add(m?.san ?? '')
      if (m?.san === 'Nxd5') took++
    }
    expect(took).toBeGreaterThanOrEqual(20)
    expect(took).toBeLessThan(40)
    expect(seen.size).toBeGreaterThan(2)
  })
})

describe('medium and hard', () => {
  const hanging = [
    'rnb1kbnr/pppp1ppp/8/4p1q1/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq - 0 1',
    'rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1',
  ]
  test.each(hanging)('takes a hanging queen: %s', (fen) => {
    const p = parseFen(fen)
    for (let seed = 1; seed <= 4; seed++) {
      expect(botMove(p, { level: 'medium', rand: rng(seed), timeMs: 150 })?.captured).toBe('q')
      expect(botMove(p, { level: 'hard', rand: rng(seed), timeMs: 150 })?.captured).toBe('q')
    }
  })

  const mateInTwo = [
    'r2qkb1r/pp2nppp/3p4/2pNN1B1/2BnP3/3P4/PPP2PPP/R2bK2R w KQkq - 1 1',
    '6k1/pp4p1/2p5/2bp4/8/P5Pb/1P3rrP/2BRRN1K b - - 0 1',
  ]
  test.each(mateInTwo)('hard finds a mate in two: %s', (fen) => {
    const p = parseFen(fen)
    const b = boardFrom(p, 16)
    expect(forcesMate(b, 1)).toBe(false)
    expect(forcesMate(b, 2)).toBe(true)
    const r = bestMove(p, { timeMs: 1200 })
    expect(r?.mate).toBe(2)
    const m = botMove(p, { level: 'hard', rand: rng(1) })
    if (!m) throw new Error('no move')
    // Every defence allows a mate in one.
    const after = play(p, m)
    for (const reply of legalMoves(after)) {
      expect(legalMoves(play(after, reply)).some((x) => x.mate)).toBe(true)
    }
  })

  test('hard sees the mate in three of the brief (checked by brute force)', () => {
    const p = parseFen('r1b1kb1r/pppp1ppp/5q2/4n3/3KP3/2N3PN/PPP4P/R1BQ1B1R b kq - 0 1')
    expect(forcesMate(boardFrom(p, 16), 2)).toBe(false)
    expect(bestMove(p, { timeMs: 1200 })?.mate).toBe(3)
  })

  test('hard keeps to its time budget and reports its depth', () => {
    const report: string[] = []
    for (const [name, fen] of [
      ['start', START_FEN],
      ['middlegame', 'r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/2N1PN2/PP1B1PPP/R2QKB1R w KQ - 0 8'],
    ] as const) {
      const p = parseFen(fen)
      const t = performance.now()
      const r = bestMove(p, { timeMs: 1200 })
      const ms = performance.now() - t
      expect(ms).toBeLessThan(1800)
      expect(isLegal(p, r?.move ?? null)).toBe(true)
      report.push(
        `${name}: depth ${String(r?.depth)}, ${String(r?.nodes)} nodes in ${String(Math.round(ms))} ms (${String(Math.round((r?.nodes ?? 0) / ms))}k nodes/s)`,
      )
    }
    // The level itself, with its default budget.
    const p = parseFen('r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/2N1PN2/PP1B1PPP/R2QKB1R w KQ - 0 8')
    const t = performance.now()
    expect(isLegal(p, botMove(p, { level: 'hard', rand: rng(1) }))).toBe(true)
    expect(performance.now() - t).toBeLessThan(1800)
    console.log(`hard on this machine: ${report.join('; ')}`)
  })
})

/** Plays `strong` (hard, short think) against a defender that searches a few plies; returns the strong side's move count to mate. */
function playOut(fen: string, maxMoves: number, seed: number): number | null {
  let p = parseFen(fen)
  const strong = p.turn
  const rand = rng(seed)
  const history = [repetitionKey(p)]
  let moves = 0
  while (status(p) === 'play') {
    if (p.turn === strong) {
      if (moves === maxMoves) return null
      moves++
    }
    const m =
      p.turn === strong
        ? botMove(p, { level: 'hard', rand, history, timeMs: 80 })
        : (bestMove(p, { timeMs: 20, maxDepth: 3, history })?.move ?? null)
    if (!m) break
    p = play(p, m)
    history.push(repetitionKey(p))
  }
  return status(p) === 'mate' && p.turn !== strong ? moves : null
}

describe('endgames', () => {
  /** A random legal K+Q v K (or K+R v K) start, White to move, Black's king not in check. */
  function randomStart(rand: () => number, piece: 'Q' | 'R'): string {
    for (;;) {
      const squares = [0, 1, 2].map(() => Math.floor(rand() * 64))
      const [wk = 0, wp = 0, bk = 0] = squares
      if (new Set(squares).size < 3) continue
      if (Math.abs((wk & 7) - (bk & 7)) <= 1 && Math.abs((wk >> 3) - (bk >> 3)) <= 1) continue
      const board: string[] = new Array<string>(64).fill('')
      board[wk] = 'K'
      board[wp] = piece
      board[bk] = 'k'
      const rows: string[] = []
      for (let r = 7; r >= 0; r--) {
        let row = ''
        let empty = 0
        for (let f = 0; f < 8; f++) {
          const c = board[r * 8 + f] ?? ''
          if (c === '') {
            empty++
            continue
          }
          if (empty) row += String(empty)
          empty = 0
          row += c
        }
        if (empty) row += String(empty)
        rows.push(row)
      }
      const fen = `${rows.join('/')} w - - 0 1`
      try {
        if (status(parseFen(fen)) === 'play') return fen
      } catch {
        // Black in check with White to move: draw again.
      }
    }
  }

  test('hard mates K+Q v K within 40 moves', () => {
    const rand = rng(2024)
    for (let game = 0; game < 3; game++) {
      const fen = randomStart(rand, 'Q')
      const moves = playOut(fen, 40, game + 1)
      expect({ fen, mated: moves !== null }).toEqual({ fen, mated: true })
    }
  })

  test('hard mates K+R v K within 50 moves', () => {
    const fen = randomStart(rng(77), 'R')
    const moves = playOut(fen, 50, 5)
    expect({ fen, mated: moves !== null }).toEqual({ fen, mated: true })
  })
})

describe('repetition', () => {
  test('the side ahead avoids going back to an earlier position', () => {
    const p = parseFen('8/8/8/2k5/8/8/8/4K2Q w - - 0 1')
    const moves = legalMoves(p)
    // Every move but two king steps leads somewhere the game has already been.
    const fresh = new Set(['e1d2', 'e1f2'])
    const history = moves.filter((m) => !fresh.has(m.uci)).map((m) => repetitionKey(play(p, m)))
    for (let seed = 1; seed <= 3; seed++) {
      const m = botMove(p, { level: 'hard', rand: rng(seed), history, timeMs: 150 })
      expect(fresh.has(m?.uci ?? '')).toBe(true)
    }
  })

  test('the side behind heads for a repetition', () => {
    const p = parseFen('8/8/8/2k5/8/8/8/4K2Q b - - 0 1')
    const moves = legalMoves(p)
    const target = moves[moves.length - 1]
    if (!target) throw new Error('no move')
    const history = [repetitionKey(play(p, target))]
    for (const level of ['medium', 'hard'] as const) {
      expect(botMove(p, { level, rand: rng(1), history, timeMs: 150 })?.uci).toBe(target.uci)
    }
  })
})
