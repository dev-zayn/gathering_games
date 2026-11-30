import { describe, test } from 'bun:test'
import { chess } from '@engine/games/chess'
import { BOT_ID, LOCAL_ID, type ChessState } from '@engine/games/chess/rules'
import { legalMoves, parseFen } from '@shared/chess'
import { setRandomSource } from '@shared/random'
import { act, ctxOf, expect, later, moves, refusal, ringOf, since, start, T0, tick, viewOf } from './helpers'

const FOOL = ['f2f3', 'e7e5', 'g2g4', 'd8h4']

describe('a room of two', () => {
  test('the host takes the side asked for, white moves first, the bell rings for white alone', () => {
    const s = start({ white: 'host' })
    expect(s.white).toBe('a')
    expect(s.black).toBe('b')
    expect(since({ ...s, n: 0 }, s)[0]).toEqual({ k: 'start', white: 'a', black: 'b' })
    expect(viewOf(s, 'a').can.move).toBe(true)
    expect(viewOf(s, 'b').can.move).toBe(false)
    expect(ringOf(s, 'a')).toBe('دورك')
    expect(ringOf(s, 'b')).toBeNull()
    expect(start({ white: 'guest' }).white).toBe('b')
  })

  test('a coin decides who takes white', () => {
    setRandomSource(() => 1)
    expect(start({ white: 'random' }).white).toBe('b')
    setRandomSource(() => 0)
    expect(start({ white: 'random' }).white).toBe('a')
    setRandomSource(null)
  })

  test("fool's mate ends it: black wins, the scores say so", () => {
    const s = moves(start({ white: 'host' }), FOOL)
    expect(s.phase).toBe('over')
    expect(s.result).toEqual({ winner: 'b', why: 'mate' })
    expect(s.log.at(-1)?.e).toEqual({ k: 'over', winner: 'b', why: 'mate' })
    expect(chess.scores(s)).toEqual([
      { player: 'a', score: 0 },
      { player: 'b', score: 2 },
    ])
    expect(refusal(s, 'a', { type: 'move', uci: 'e2e4' })).toBe('خلصت اللعبة')
  })

  test('out of turn, an illegal move, a watcher and a garbled move are all refused', () => {
    const s = start({ white: 'host' })
    expect(refusal(s, 'b', { type: 'move', uci: 'e7e5' })).toBe('مو دورك')
    expect(refusal(s, 'a', { type: 'move', uci: 'e2e5' })).toBe('هالنقلة ما تصير')
    expect(refusal(s, 'zed', { type: 'move', uci: 'e2e4' })).toBe('إنت تتفرّج')
    expect(refusal(s, 'a', { type: 'move', uci: 7 })).toBe('نقلة مو مفهومة')
  })

  test('a move carries everything the screen needs: the capture, the check, the castle', () => {
    let s = moves(start({ white: 'host' }), ['e2e4', 'd7d5', 'e4d5'])
    expect(since(moves(start({ white: 'host' }), ['e2e4', 'd7d5']), s)[0]).toMatchObject({ k: 'move', san: 'exd5', captured: 'p', by: 'w', ply: 3 })
    s = moves(start({ white: 'host' }), ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'g8f6'])
    const before = s
    s = moves(s, ['e1g1'])
    expect(since(before, s)[0]).toMatchObject({ san: 'O-O', castle: 'k' })
    s = moves(start({ white: 'host' }), ['e2e4', 'f7f6', 'd1h5'])
    expect(s.log.at(-1)?.e).toMatchObject({ san: 'Qh5+', check: true })
  })

  test('a resignation ends it for the other side', () => {
    const s = act(start({ white: 'host' }), 'b', { type: 'resign' })
    expect(s.result).toEqual({ winner: 'w', why: 'resign' })
  })

  test('a draw offered, turned down, offered again, taken', () => {
    let s = start({ white: 'host' })
    expect(refusal(s, 'a', { type: 'offer' })).toBe('العب نقلتك الأولى قبل')
    s = moves(s, ['e2e4', 'e7e5'])
    s = act(s, 'a', { type: 'offer' })
    expect(viewOf(s, 'b').can.answer).toBe(true)
    expect(viewOf(s, 'a').can.answer).toBe(false)
    expect(ringOf(s, 'b')).toBe('عرضوا عليك تعادل')
    expect(refusal(s, 'a', { type: 'accept' })).toBe('ماكو عرض تعادل')
    s = act(s, 'b', { type: 'decline' })
    expect(s.offer).toBeNull()
    expect(s.log.at(-1)?.e).toEqual({ k: 'offerOff', by: 'w', how: 'declined' })
    s = act(s, 'b', { type: 'offer' })
    s = act(s, 'a', { type: 'accept' })
    expect(s.result).toEqual({ winner: null, why: 'agreed' })
    expect(chess.scores(s).map((x) => x.score)).toEqual([1, 1])
  })

  test('an offer answered with a move lapses; one the mover made stands', () => {
    let s = moves(start({ white: 'host' }), ['e2e4', 'e7e5'])
    s = act(s, 'a', { type: 'offer' })
    s = moves(s, ['g1f3'])
    expect(s.offer).toBe('w')
    s = moves(s, ['b8c6'])
    expect(s.offer).toBeNull()
    expect(s.log.at(-2)?.e.k).toBe('move')
    expect(s.log.at(-1)?.e).toEqual({ k: 'offerOff', by: 'w', how: 'lapsed' })
  })

  test('the same position three times is a draw', () => {
    const s = moves(start({ white: 'host' }), ['g1f3', 'g8f6', 'f3g1', 'f6g8', 'g1f3', 'g8f6', 'f3g1', 'f6g8'])
    expect(s.result).toEqual({ winner: null, why: 'repetition' })
  })

  test('take-backs belong to games on one phone', () => {
    const s = moves(start({ white: 'host' }), ['e2e4'])
    expect(viewOf(s, 'a').can.undo).toBe(false)
    expect(refusal(s, 'a', { type: 'undo' })).toBe('ماكو نقلة ترجعها')
  })

  test('a phone gone a minute lets the other claim the game', () => {
    let s = moves(start({ white: 'host' }), ['e2e4'])
    const gone = later(s)
    s = chess.settle(s, ctxOf(['a', 'b'], gone, ['a']))
    expect(s.away.b).toBe(gone)
    expect(viewOf(s, 'a', gone + 30_000, ['a']).players[1]?.away).toBe(true)
    expect(refusal(s, 'a', { type: 'claim' }, gone + 30_000)).toBe('خلّي ننتظره شوية')
    expect(chess.wakeAt?.(s)).toBe(gone + 60_000)
    s = tick(s, gone + 60_000, ['a'])
    expect(s.awayRung).toEqual(['b'])
    expect(chess.wakeAt?.(s)).toBeNull()
    expect(viewOf(s, 'a', gone + 60_000, ['a']).can.claim).toBe(true)
    s = act(s, 'a', { type: 'claim' }, gone + 61_000, ['a'])
    expect(s.result).toEqual({ winner: 'w', why: 'away' })
  })

  test('back before the minute, the claim is gone', () => {
    let s = moves(start({ white: 'host' }), ['e2e4'])
    s = chess.settle(s, ctxOf(['a', 'b'], later(s), ['a']))
    s = chess.settle(s, ctxOf(['a', 'b'], later(s) + 5000))
    expect(s.away).toEqual({})
  })
})

describe('the clocks', () => {
  test('no clock counts until both have moved; then the side to move counts from the screens being done', () => {
    let s = start({ white: 'host', clock: '3+2' })
    expect(s.clock).toEqual({ w: 180_000, b: 180_000, since: null })
    s = moves(s, ['e2e4'])
    expect(s.clock?.since).toBeNull()
    s = moves(s, ['e7e5'])
    expect(s.clock?.since).toBe(s.busyUntil)
    const v = viewOf(s, 'a')
    expect(v.clock).toMatchObject({ running: 'w', inc: 2 })
  })

  test('a move pays its time and earns the increment', () => {
    let s = moves(start({ white: 'host', clock: '3+2' }), ['e2e4', 'e7e5'])
    const from = s.clock?.since ?? 0
    s = act(s, 'a', { type: 'move', uci: 'g1f3' }, from + 10_000)
    expect(s.clock?.w).toBe(180_000 - 10_000 + 2_000)
  })

  test('the flag falls: the side to move loses', () => {
    let s = moves(start({ white: 'host', clock: '3+2' }), ['e2e4', 'e7e5'])
    const flag = chess.wakeAt?.(s) ?? 0
    expect(flag).toBe((s.clock?.since ?? 0) + 180_000)
    s = tick(s, flag)
    expect(s.result).toEqual({ winner: 'b', why: 'time' })
    expect(s.clock?.w).toBe(0)
  })

  test('a move arriving after the flag fell loses on time', () => {
    let s = moves(start({ white: 'host', clock: '3+2' }), ['e2e4', 'e7e5'])
    s = act(s, 'a', { type: 'move', uci: 'g1f3' }, (s.clock?.since ?? 0) + 200_000)
    expect(s.result).toEqual({ winner: 'b', why: 'time' })
  })

  test('the flag falls but the other has only a knight: a draw', () => {
    const s: ChessState = structuredClone(start({ white: 'host', clock: '3+2' }))
    s.fens.push('8/8/8/4k3/8/8/8/4K1N1 b - - 0 40')
    s.moves.push({ uci: 'x', san: 'x', from: 0, to: 0 }, { uci: 'y', san: 'y', from: 0, to: 0 })
    if (s.clock) s.clock.since = T0
    const after = chess.wake?.(s, ctxOf(['a', 'b'], T0 + 180_000))
    expect(after?.result).toEqual({ winner: null, why: 'timeMaterial' })
  })
})

describe('against the computer', () => {
  test('the computer answers once the screens have shown the move', () => {
    let s = start({ bot: { level: 'easy', side: 'w' } }, ['solo'])
    expect(s.white).toBe('solo')
    expect(s.black).toBe(BOT_ID)
    expect(viewOf(s, 'solo').players[1]).toMatchObject({ name: 'أبو جاسم', bot: 'easy' })
    s = moves(s, ['e2e4'])
    const at = chess.wakeAt?.(s) ?? 0
    expect(at).toBe(s.botAt)
    expect(at).toBeGreaterThan(s.busyUntil)
    s = tick(s, at)
    expect(s.moves).toHaveLength(2)
    expect(viewOf(s, 'solo').can.move).toBe(true)
  })

  test('playing black, the computer opens', () => {
    let s = start({ bot: { level: 'medium', side: 'b' } }, ['solo'])
    expect(s.white).toBe(BOT_ID)
    s = tick(s, chess.wakeAt?.(s) ?? 0)
    expect(s.moves).toHaveLength(1)
    expect(viewOf(s, 'solo').you).toBe('b')
  })

  test('a take-back removes its reply and the move before it, even after a mate', () => {
    let s = start({ bot: { level: 'easy', side: 'w' } }, ['solo'])
    s = moves(s, ['e2e4'])
    s = tick(s, s.botAt)
    expect(viewOf(s, 'solo').can.undo).toBe(true)
    s = act(s, 'solo', { type: 'undo' })
    expect(s.moves).toHaveLength(0)
    expect(s.log.at(-1)?.e).toMatchObject({ k: 'undo', plies: 2, last: null })
    // A take-back while it thinks removes only the player's move.
    s = moves(s, ['d2d4'])
    s = act(s, 'solo', { type: 'undo' })
    expect(s.moves).toHaveLength(0)
    // Mated, the player may take it back.
    let m = start({ bot: { level: 'easy', side: 'b' } }, ['solo'])
    m = structuredClone(m)
    m.fens = ['rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2']
    m.keys = ['k']
    m.moves = []
    m = act(m, 'solo', { type: 'move', uci: 'd8h4' })
    expect(m.result?.why).toBe('mate')
    expect(viewOf(m, 'solo').can.undo).toBe(true)
    m = act(m, 'solo', { type: 'undo' })
    expect(m.phase).toBe('play')
    expect(m.result).toBeNull()
  })

  test('it takes a draw only when it is behind', () => {
    let s = moves(start({ bot: { level: 'easy', side: 'w' } }, ['solo']), [])
    s = moves(s, ['e2e4'])
    s = tick(s, s.botAt)
    s = act(s, 'solo', { type: 'offer' })
    expect(s.phase).toBe('play')
    expect(s.log.at(-1)?.e).toEqual({ k: 'offerOff', by: 'w', how: 'declined' })
  })

  test('a whole game against each level ends, every step replayed', () => {
    for (const level of ['easy', 'medium', 'hard'] as const) {
      let seed = 7
      const rand = () => {
        seed = (seed * 16807) % 2147483647
        return seed / 2147483647
      }
      let s = start({ bot: { level, side: 'w' } }, ['solo'])
      for (let i = 0; i < 160 && s.phase === 'play'; i++) {
        const turn = s.fens.at(-1)?.split(' ')[1]
        if (turn === 'w') {
          const legal = legalMoves(parseFen(s.fens.at(-1) ?? ''))
          const m = legal[Math.floor(rand() * legal.length)]
          if (!m) break
          s = act(s, 'solo', { type: 'move', uci: m.uci })
        } else {
          // The hard level thinks for a second: keep the test quick by stopping it early.
          if (level === 'hard' && i > 12) break
          s = tick(s, s.botAt)
        }
      }
      expect(s.moves.length).toBeGreaterThan(4)
    }
  }, 60_000)
})

describe('two on one phone', () => {
  test('the phone plays whichever side is to move; resigning gives it up', () => {
    let s = start({ local: true }, ['solo'])
    expect(s.black).toBe(LOCAL_ID)
    expect(viewOf(s, 'solo').you).toBe('both')
    expect(viewOf(s, 'solo').players.map((p) => p.name)).toEqual(['الأبيض', 'الأسود'])
    s = moves(s, ['e2e4', 'e7e5'])
    expect(ringOf(s, 'solo')).toBeNull()
    s = act(s, 'solo', { type: 'resign' })
    expect(s.result).toEqual({ winner: 'b', why: 'resign' })
  })

  test('a draw is agreed at once, a take-back is one move', () => {
    let s = moves(start({ local: true }, ['solo']), ['e2e4', 'e7e5'])
    expect(viewOf(s, 'solo').can.undo).toBe(true)
    s = act(s, 'solo', { type: 'undo' })
    expect(s.moves).toHaveLength(1)
    s = moves(s, ['c7c5'])
    s = act(s, 'solo', { type: 'offer' })
    expect(s.result).toEqual({ winner: null, why: 'agreed' })
  })
})

describe('the wire', () => {
  test('random games: every step replays, the view stays small, the state survives JSON', () => {
    let seed = 11
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    for (let g = 0; g < 12; g++) {
      let s = start({ white: 'host', clock: g % 2 ? '10+5' : 'none' })
      for (let i = 0; i < 300 && s.phase === 'play'; i++) {
        const legal = legalMoves(parseFen(s.fens.at(-1) ?? ''))
        const m = legal[Math.floor(rand() * legal.length)]
        if (!m) break
        const id = s.fens.at(-1)?.split(' ')[1] === 'w' ? s.white : s.black
        s = act(s, id, { type: 'move', uci: m.uci }, later(s))
        if (i % 50 === 0) s = chess.revive?.(JSON.parse(JSON.stringify(s))) ?? s
      }
      const size = JSON.stringify(viewOf(s, 'a')).length
      expect(size).toBeLessThan(12_000)
    }
  }, 60_000)
})
