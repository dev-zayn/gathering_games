import { describe, expect, test } from 'bun:test'
import { domino } from '../engine/games/domino'
import { AWAY_PLAY_MS, NEXT_MS, type DominoState } from '../engine/games/domino/rules'
import { endsOf, fullSet, handPips, has, sameTile, type Tile } from '../shared/domino'
import { ctxOf, playOut, roomOptions, sameAsTruth, soloOptions, withSeed } from './helpers'

/** Every step: 28 tiles, each in exactly one place; the log short; the open ends what the chain says. */
function sound(s: DominoState) {
  const all: Tile[] = [...s.hands.flat(), ...s.boneyard, ...(s.chain.first ? [s.chain.first] : []), ...s.chain.left, ...s.chain.right]
  if (s.options.rules.kind === 'draw' || s.phase !== 'play') {
    // A block game sets the leftover tiles aside: they are in no hand and not on the table.
    for (const t of all) expect(all.filter((u) => sameTile(u, t))).toHaveLength(1)
  }
  if (s.options.rules.kind === 'draw') expect(all).toHaveLength(28)
  expect(s.log.length).toBeLessThanOrEqual(40)
  // Each arm's tiles meet: inner to the number before.
  const c = s.chain
  if (c.first) {
    let open = c.first[0]
    for (const t of c.left) {
      expect(t[0]).toBe(open)
      open = t[1]
    }
    open = c.first[1]
    for (const t of c.right) {
      expect(t[0]).toBe(open)
      open = t[1]
    }
  }
}

const LEVELS = ['easy', 'medium', 'hard'] as const

describe('whole matches', () => {
  test('against the computer: every event replayed shows the truth, the scores add up, someone wins', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const ids = ['solo']
      const kind = seed % 2 === 0 ? 'draw' : 'block'
      const played = withSeed(seed, () => playOut(soloOptions({ bots: 1 + (seed % 3), level: LEVELS[seed % 3] ?? 'medium', rules: { kind, target: 100 } }), ids, undefined, sound))
      const s = played.state
      expect(s.phase).toBe('over')
      expect(Math.max(...s.scores)).toBeGreaterThanOrEqual(100)
      expect(s.history.reduce((n, h) => n + h.points, 0)).toBe(s.scores.reduce((a, b) => a + b, 0))
      expect(s.places).toHaveLength(s.seats.length)
      expect(s.scores[s.places[0] ?? 0]).toBe(Math.max(...s.scores))
      expect(sameAsTruth(played, ids)).toBe(true)
    }
  })

  test('one round: the match ends with the round, ranked by points then pips left', () => {
    for (let seed = 100; seed <= 120; seed++) {
      const played = withSeed(seed, () => playOut(soloOptions({ bots: 3, rules: { target: 0 } }), ['solo'], undefined, sound))
      const s = played.state
      expect(s.phase).toBe('over')
      expect(s.round).toBe(1)
      expect(played.events.filter((e) => e.k === 'round')).toHaveLength(1)
      const r = s.result
      if (!r) throw new Error('no result')
      if (r.winner !== null) expect(s.places[0]).toBe(r.winner)
      expect(sameAsTruth(played, ['solo'])).toBe(true)
    }
  })

  test('teams: partners share a score; the winning team ranks first', () => {
    for (let seed = 200; seed <= 215; seed++) {
      const played = withSeed(seed, () => playOut(soloOptions({ bots: 3, level: 'hard', rules: { teams: true, kind: 'block', target: 50 } }), ['solo'], undefined, sound))
      const s = played.state
      expect(s.phase).toBe('over')
      expect(s.scores[0]).toBe(s.scores[2] ?? -1)
      expect(s.scores[1]).toBe(s.scores[3] ?? -1)
      const best = s.places[0] ?? 0
      expect(s.places[1]).toBe((best + 2) % 4)
      const view = domino.view(s, ctxOf(['solo'], 0), 'solo').view
      expect(view.seats.map((x) => x.team)).toEqual([0, 1, 0, 1])
      expect(view.seats[best]?.place).toBe(1)
      expect(view.seats[(best + 2) % 4]?.place).toBe(1)
      expect(sameAsTruth(played, ['solo'])).toBe(true)
    }
  })

  test('a block game deals seven each and never draws', () => {
    const s = withSeed(3, () => domino.start(ctxOf(['solo'], 0), soloOptions({ bots: 2, rules: { kind: 'block' } })))
    expect(s.hands.map((h) => h.length)).toEqual([7, 7, 7])
    expect(s.boneyard).toHaveLength(0)
    const played = withSeed(4, () => playOut(soloOptions({ bots: 2, rules: { kind: 'block', target: 50 } }), ['solo'], undefined, sound))
    expect(played.events.some((e) => e.k === 'draw')).toBe(false)
  })

  test('the first round opens with the highest double, and the leader must lay it', () => {
    for (let seed = 1; seed <= 30; seed++) {
      const s = withSeed(seed, () => domino.start(ctxOf(['solo'], 0), soloOptions({ bots: 1 })))
      const lead = s.lead
      if (!lead) throw new Error('no lead')
      const doubles = s.hands.flat().filter((t) => t[0] === t[1])
      if (doubles.length > 0) expect(lead[0]).toBe(Math.max(...doubles.map((t) => t[0])))
      expect(s.hands[s.turn]?.some((t) => sameTile(t, lead))).toBe(true)
      if (s.seats[s.turn]?.id === 'solo') {
        const other = s.hands[s.turn]?.find((t) => !sameTile(t, lead))
        if (other) {
          const r = domino.act(s, ctxOf(['solo'], 0), 'solo', { type: 'play', tile: other, end: 'right' })
          expect('error' in r ? r.error : '').toContain('افتح')
        }
      }
    }
  })

  test('who cannot play draws until a tile fits, by itself; the others see only that a tile was drawn', () => {
    let found = false
    for (let seed = 1; seed <= 60 && !found; seed++) {
      const played = withSeed(seed, () => playOut(roomOptions({ bots: 1 }), ['a', 'b'], undefined, sound))
      const draws = played.events.filter((e) => e.k === 'draw')
      if (draws.length === 0) continue
      found = true
      // `a` watches: its own draws come with the tile, the others' without.
      for (const d of draws) {
        const seat = played.state.seats.findIndex((x) => x.id === 'a')
        expect(d.tile === null).toBe(d.seat !== seat)
      }
      expect(sameAsTruth(played, ['a', 'b'])).toBe(true)
    }
    expect(found).toBe(true)
  })

  test('a view never carries another hand: not in its hands, not in its log', () => {
    const ids = ['a', 'b', 'c']
    const s = withSeed(9, () => domino.start(ctxOf(ids, 0), roomOptions({ bots: 1 })))
    for (const id of ids) {
      const view = domino.view(s, ctxOf(ids, 0), id).view
      const own = view.you ?? -1
      view.hands.forEach((h, i) => {
        expect(h === null).toBe(i !== own)
      })
      for (const l of view.log) {
        if (l.e.k === 'deal') {
          l.e.hands.forEach((h, i) => {
            expect(h === null).toBe(i !== own)
          })
        }
      }
    }
  })

  test('one phone passed round: the owner plays every seat; between rounds it waits for the tap', () => {
    const ids = ['solo']
    const s = withSeed(7, () => domino.start(ctxOf(ids, 0), soloOptions({ bots: 0, local: 2 })))
    expect(s.seats.map((x) => x.id)).toEqual(['solo', 'local:1', 'local:2'])
    expect(domino.wakeAt?.(s)).toBe(null)
    const view = domino.view(s, ctxOf(ids, 0), 'solo').view
    expect(view.mine).toEqual([0, 1, 2])
    expect(view.seats.map((x) => x.name)).toEqual(['solo', 'اللاعب 2', 'اللاعب 3'])
    expect(view.can.play.length).toBeGreaterThan(0)
    const played = withSeed(8, () => playOut(soloOptions({ bots: 0, local: 3, rules: { target: 50 } }), ids, undefined, sound))
    expect(played.state.phase).toBe('over')
    expect(sameAsTruth(played, ids)).toBe(true)
  })

  test('a room of two: each acts only on its own turn; the next round deals itself', () => {
    const ids = ['a', 'b']
    const s = withSeed(3, () => domino.start(ctxOf(ids, 0), roomOptions()))
    const other = s.seats[s.turn]?.id === 'a' ? 'b' : 'a'
    const p = domino.view(s, ctxOf(ids, 0), s.seats[s.turn]?.id ?? '').view.can.play[0]
    expect(domino.act(s, ctxOf(ids, 0), other, { type: 'play', ...p })).toEqual({ error: 'ليس دورك' })
    expect(domino.act(s, ctxOf(ids, 0), 'z', { type: 'play', ...p })).toEqual({ error: 'لست في هذه اللعبة' })
    const played = withSeed(4, () => playOut(roomOptions(), ids, undefined, sound))
    expect(played.state.phase).toBe('over')
    expect(played.state.round).toBeGreaterThan(1)
    expect(sameAsTruth(played, ids)).toBe(true)
    const scores = domino.scores(played.state)
    expect(scores.map((r) => r.player).sort()).toEqual(['a', 'b'])
    expect(scores.find((r) => r.rank === 1)?.score).toBeGreaterThanOrEqual(100)
  })

  test('between rounds in a room: every person ready deals at once, else the clock does', () => {
    const ids = ['a', 'b']
    let s = withSeed(12, () => domino.start(ctxOf(ids, 0), roomOptions({ rules: { target: 150 } })))
    for (let guard = 0; s.phase === 'play' && guard < 200; guard++) {
      const id = s.seats[s.turn]?.id ?? ''
      const view = domino.view(s, ctxOf(ids, 0), id).view
      const next = domino.act(s, ctxOf(ids, 0), id, { type: 'play', ...view.can.play[0] })
      if ('error' in next) throw new Error(next.error)
      s = next
    }
    expect(s.phase).toBe('round')
    expect(domino.wakeAt?.(s)).toBe(s.busyUntil + NEXT_MS)
    const one = domino.act(s, ctxOf(ids, 0), 'a', { type: 'next' })
    if ('error' in one) throw new Error(one.error)
    expect(one.phase).toBe('round')
    const both = domino.act(one, ctxOf(ids, 0), 'b', { type: 'next' })
    if ('error' in both) throw new Error(both.error)
    expect(both.phase).toBe('play')
    expect(both.round).toBe(2)
    const timed = withSeed(13, () => domino.wake?.(s, ctxOf(ids, s.busyUntil + NEXT_MS)))
    expect(timed?.round).toBe(2)
  })

  test('the clock lays a tile for a quiet phone; a phone gone is played after five seconds', () => {
    const ids = ['a', 'b']
    const s = withSeed(5, () => domino.start(ctxOf(ids, 0), roomOptions({ clock: 20 })))
    const due = domino.wakeAt?.(s) ?? 0
    expect(due).toBe(s.busyUntil + 20_000)
    const next = withSeed(6, () => domino.wake?.(s, ctxOf(ids, due)))
    expect(next?.log.some((l) => l.e.k === 'play')).toBe(true)

    const quiet = withSeed(9, () => domino.start(ctxOf(ids, 0), roomOptions({ clock: 0 })))
    const gone = quiet.seats[quiet.turn]?.id ?? ''
    const here = ids.filter((id) => id !== gone)
    const settled = domino.settle(quiet, ctxOf(ids, 100, here))
    expect(settled.away[gone]).toBe(100)
    expect(domino.wakeAt?.(settled)).toBe(Math.max(100 + AWAY_PLAY_MS, settled.botAt))
    const back = domino.settle(settled, ctxOf(ids, 200))
    expect(back.away[gone]).toBeUndefined()
  })

  test('a blocked round: nobody holds a tile for either end, and the lightest hand wins', () => {
    let seen = 0
    for (let seed = 1; seed <= 80; seed++) {
      const played = withSeed(seed, () => playOut(soloOptions({ bots: 3, rules: { kind: 'block', target: 0 } }), ['solo'], undefined, sound))
      const r = played.state.result
      if (!r?.blocked) continue
      seen += 1
      const ends = endsOf(played.state.chain)
      if (!ends) throw new Error('blocked with no chain')
      for (const hand of r.hands) expect(hand.some((t) => has(t, ends.left) || has(t, ends.right))).toBe(false)
      if (r.winner !== null) expect(r.pips[r.winner]).toBe(Math.min(...r.pips))
      expect(r.pips).toEqual(r.hands.map(handPips))
    }
    expect(seen).toBeGreaterThan(0)
  })

  test('the 28 tiles: every round deals from the full set', () => {
    const s = withSeed(21, () => domino.start(ctxOf(['solo'], 0), soloOptions({ bots: 1 })))
    const all = [...s.hands.flat(), ...s.boneyard, ...(s.chain.first ? [s.chain.first] : [])]
    expect(all).toHaveLength(28)
    for (const t of fullSet()) expect(all.some((u) => sameTile(u, t))).toBe(true)
  })
})
