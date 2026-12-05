import { describe, expect, test } from 'bun:test'
import { ludo, coloursFor } from '../engine/games/ludo'
import { AWAY_PLAY_MS, type LudoState } from '../engine/games/ludo/rules'
import { HOME, SAFE, trackOf } from '../shared/ludo'
import { ctxOf, playOut, sameAsTruth, soloOptions, withSeed } from './helpers'

/** Every step: pawns where pawns may be, and no two colours on a square that isn't safe. */
function sound(s: LudoState) {
  const at = new Map<number, number>()
  s.pawns.forEach((pawns, seat) => {
    for (const p of pawns) {
      expect(p >= -1 && p <= HOME).toBe(true)
      if (s.out[seat]) continue
      const sq = trackOf(s.seats[seat]?.colour ?? 0, p)
      if (sq === null || SAFE.has(sq)) continue
      const there = at.get(sq)
      if (there !== undefined && there !== seat) throw new Error(`two colours on square ${String(sq)}`)
      at.set(sq, seat)
    }
  })
  expect(s.log.length).toBeLessThanOrEqual(40)
}

describe('seats', () => {
  test('two sit opposite, three take three corners, four all four; one phone starts from its own colour', () => {
    expect(coloursFor(2, 0)).toEqual([0, 2])
    expect(coloursFor(3, 0)).toEqual([0, 1, 2])
    expect(coloursFor(4, 0)).toEqual([0, 1, 2, 3])
    expect(coloursFor(2, 3)).toEqual([3, 1])
    expect(coloursFor(3, 2)).toEqual([2, 3, 0])
  })

  test('a room: the host is red, the others in order, the computer after them', () => {
    const s = withSeed(1, () => ludo.start(ctxOf(['host', 'guest'], 0), { ...soloOptions({ bots: 1 }), colour: null }))
    expect(s.seats.map((x) => [x.id, x.colour, x.bot])).toEqual([
      ['host', 0, null],
      ['guest', 1, null],
      ['bot:1', 2, 'medium'],
    ])
  })
})

describe('whole games', () => {
  test('against the computer: every event replayed shows the truth, and the game ends with a winner', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const ids = ['solo']
      const played = withSeed(seed, () => playOut(soloOptions({ bots: 1 + (seed % 3), level: (['easy', 'medium', 'hard'] as const)[seed % 3] ?? 'medium' }), ids, undefined, sound))
      expect(played.state.phase).toBe('over')
      expect(played.state.places).toHaveLength(played.state.seats.length)
      const winner = played.state.places[0] ?? -1
      expect(played.state.pawns[winner]?.every((p) => p === HOME)).toBe(true)
      expect(sameAsTruth(played, ids)).toBe(true)
    }
  })

  test('house rules: blocks, play on to the last place, no bonuses', () => {
    for (let seed = 50; seed <= 70; seed++) {
      const ids = ['solo']
      const played = withSeed(seed, () =>
        playOut(soloOptions({ bots: 3, level: 'hard', rules: { blocks: true, playOn: true, captureBonus: seed % 2 === 0, homeBonus: false } }), ids, undefined, sound),
      )
      const s = played.state
      expect(s.phase).toBe('over')
      // Play on: three finished, in order, before the last.
      for (const seat of s.places.slice(0, 3)) expect(s.pawns[seat]?.every((p) => p === HOME)).toBe(true)
      expect(sameAsTruth(played, ids)).toBe(true)
    }
  })

  test('one phone passed round: the owner plays every person seat; nothing runs by itself', () => {
    const ids = ['solo']
    const s = withSeed(7, () => ludo.start(ctxOf(ids, 0), soloOptions({ bots: 0, local: 2, colour: 1 })))
    expect(s.seats.map((x) => [x.id, x.colour])).toEqual([
      ['solo', 1],
      ['local:1', 2],
      ['local:2', 3],
    ])
    expect(ludo.wakeAt?.(s)).toBe(null)
    const view = ludo.view(s, ctxOf(ids, 0), 'solo').view
    expect(view.mine).toEqual([0, 1, 2])
    expect(view.can.roll).toBe(true)
    const played = withSeed(8, () => playOut(soloOptions({ bots: 0, local: 3, colour: 2 }), ids, undefined, sound))
    expect(played.state.phase).toBe('over')
    expect(sameAsTruth(played, ids)).toBe(true)
  })

  test('a room of two: each acts only on its own turn', () => {
    const ids = ['a', 'b']
    const s = withSeed(3, () => ludo.start(ctxOf(ids, 0), { ...soloOptions({ bots: 0, clock: 0 }), colour: null }))
    const other = s.seats[s.turn]?.id === 'a' ? 'b' : 'a'
    expect(ludo.act(s, ctxOf(ids, 0), other, { type: 'roll' })).toEqual({ error: 'ليس دورك' })
    expect(ludo.act(s, ctxOf(ids, 0), 'z', { type: 'roll' })).toEqual({ error: 'لست في هذه اللعبة' })
    const played = withSeed(4, () => playOut({ ...soloOptions({ bots: 0 }), colour: null }, ids, undefined, sound))
    expect(played.state.phase).toBe('over')
    expect(sameAsTruth(played, ids)).toBe(true)
    const scores = ludo.scores(played.state)
    expect(scores.map((r) => r.rank).sort()).toEqual([1, 2])
    expect(scores.find((r) => r.rank === 1)?.score).toBe(4)
  })
})

describe('the clock and phones gone', () => {
  test('a step left past the clock is played for its phone', () => {
    const ids = ['a', 'b']
    const s = withSeed(5, () => ludo.start(ctxOf(ids, 0), { ...soloOptions({ bots: 0, clock: 15 }), colour: null }))
    const due = ludo.wakeAt?.(s) ?? 0
    expect(due).toBe(s.busyUntil + 15_000)
    const next = withSeed(6, () => ludo.wake?.(s, ctxOf(ids, due)))
    expect(next?.n).toBeGreaterThan(s.n)
    expect(next?.log.some((l) => l.e.k === 'roll')).toBe(true)
  })

  test('a phone gone has its steps played after five seconds', () => {
    const ids = ['a', 'b']
    const s = withSeed(9, () => ludo.start(ctxOf(ids, 0), { ...soloOptions({ bots: 0, clock: 0 }), colour: null }))
    const gone = s.seats[s.turn]?.id ?? ''
    const here = ids.filter((id) => id !== gone)
    const settled = ludo.settle(s, ctxOf(ids, 100, here))
    expect(settled.away[gone]).toBe(100)
    expect(ludo.wakeAt?.(settled)).toBe(Math.max(100 + AWAY_PLAY_MS, settled.botAt))
    const back = ludo.settle(settled, ctxOf(ids, 200))
    expect(back.away[gone]).toBeUndefined()
  })

  test('a player who leaves is out; with one left, the game ends and they are last', () => {
    const ids = ['a', 'b', 'c']
    const s = withSeed(11, () => ludo.start(ctxOf(ids, 0), { ...soloOptions({ bots: 0, clock: 0 }), colour: null }))
    const once = ludo.act(s, ctxOf(ids, 0), 'b', { type: 'resign' })
    if ('error' in once) throw new Error(once.error)
    expect(once.out[1]).toBe(true)
    expect(once.phase).toBe('play')
    const twice = ludo.act(once, ctxOf(ids, 0), 'c', { type: 'resign' })
    if ('error' in twice) throw new Error(twice.error)
    expect(twice.phase).toBe('over')
    expect(twice.places).toEqual([0, 1, 2])
  })
})
