// Smoke test: easy against medium for twenty seeded games, with every
// position checked for the things that must never happen whatever the bots
// choose, and every move round-tripped through SAN, UCI and FEN.

import { expect, test } from 'bun:test'
import { START_FEN, attacked, botMove, findMove, legalMoves, parseFen, play, repetitionKey, status, toFen } from '../shared/chess'
import type { Level, Position, Side } from '../shared/chess'

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

function sane(p: Position): string | null {
  const kings: Record<Side, number[]> = { w: [], b: [] }
  for (let sq = 0; sq < 64; sq++) {
    const pc = p.board[sq]
    if (!pc) continue
    if (pc.type === 'k') kings[pc.color].push(sq)
    if (pc.type === 'p' && (sq < 8 || sq >= 56)) return 'a pawn on the first or last rank'
  }
  if (kings.w.length !== 1 || kings.b.length !== 1) return 'not one king each'
  const waiting: Side = p.turn === 'w' ? 'b' : 'w'
  if (attacked(p, kings[waiting][0] ?? 0, p.turn)) return 'the side not to move is in check'
  return null
}

test('20 games of easy v medium stay sane', () => {
  const results: Record<string, number> = {}
  for (let game = 0; game < 20; game++) {
    const rand = rng(1000 + game)
    // Alternate colours: even games give easy White.
    const levelOf = (side: Side): Level => ((side === 'w') === (game % 2 === 0) ? 'easy' : 'medium')
    let p = parseFen(START_FEN)
    const history = [repetitionKey(p)]
    let end = 'unfinished'
    for (let ply = 0; ply < 120; ply++) {
      const st = status(p)
      if (st !== 'play') {
        end = st === 'mate' ? `${levelOf(p.turn === 'w' ? 'b' : 'w')} mates` : st
        break
      }
      if (history.filter((k) => k === history[history.length - 1]).length >= 3) {
        end = 'repetition'
        break
      }
      const m = botMove(p, { level: levelOf(p.turn), rand, history, timeMs: 8 })
      if (!m) throw new Error(`no move in ${toFen(p)}`)
      expect(legalMoves(p).some((x) => x.uci === m.uci)).toBe(true)
      expect(findMove(p, m.san)?.uci).toBe(m.uci)
      p = play(p, m)
      expect(sane(p)).toBeNull()
      expect(toFen(parseFen(toFen(p)))).toBe(toFen(p))
      history.push(repetitionKey(p))
    }
    results[end] = (results[end] ?? 0) + 1
  }
  console.log('easy v medium:', JSON.stringify(results))
  // Medium should win most of them.
  expect(results['medium mates'] ?? 0).toBeGreaterThan(results['easy mates'] ?? 0)
}, 30_000)
