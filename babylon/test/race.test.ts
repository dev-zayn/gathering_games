import { describe, expect, test } from 'bun:test'
import { babylon, type BabylonState } from '../engine/games/babylon'
import { isRefusal, type Ctx } from '../engine/engine'
import { botAction } from '../shared/run'

// The race as the host's table runs it: options, start, every player's moves
// (the bot's), settle and each phone's view, until the race is over.

const ctxOf = (ids: string[], now = 1_000): Ctx => ({
  ids,
  names: Object.fromEntries(ids.map((id, i) => [id, `لاعب ${String(i + 1)}`])),
  connected: new Set(ids),
  hostId: ids[0] ?? '',
  now,
})

function begin(ids: string[], raw: unknown): BabylonState {
  const o = babylon.options(raw)
  if (isRefusal(o)) throw new Error(o.error)
  return babylon.settle(babylon.start(ctxOf(ids), o), ctxOf(ids))
}

/** Every player moves once (the bot's choice), until no one can or `cap` rounds pass. */
function race(s: BabylonState, ids: string[], cap = 4000): BabylonState {
  const ctx = ctxOf(ids)
  for (let i = 0; i < cap && s.phase === 'playing'; i++) {
    let moved = false
    for (const id of ids) {
      const run = s.runs[id]
      if (!run || run.stage === 'lost' || run.stage === 'won') continue
      const next = babylon.act(s, ctx, id, botAction(run))
      if (isRefusal(next)) throw new Error(`refused: ${next.error}`)
      s = babylon.settle(next, ctx)
      moved = true
      const { view } = babylon.view(s, ctx, id)
      expect(JSON.stringify(view).length).toBeLessThan(12 * 1024)
    }
    if (!moved) break
  }
  return s
}

describe('the race', () => {
  test('options: a room picks 3, 5 or 8 gates; a run alone is always 8', () => {
    expect(babylon.options({ gates: 5 })).toEqual({ gates: 5, solo: false })
    expect(isRefusal(babylon.options({ gates: 4 }))).toBe(true)
    expect(babylon.options({ gates: 3, solo: true })).toEqual({ gates: 8, solo: true })
  })

  test('every player runs from the same seed and the same first deal', () => {
    const ids = ['a', 'b', 'c']
    let s = begin(ids, { gates: 3 })
    const ctx = ctxOf(ids)
    for (const id of ids) {
      const next = babylon.act(s, ctx, id, { type: 'fight' })
      if (isRefusal(next)) throw new Error(next.error)
      s = next
    }
    const hands = ids.map((id) => s.runs[id]?.hand.join(','))
    expect(new Set(hands).size).toBe(1)
  })

  test('a three-player race of 3 gates ends, ranked by reach then points', () => {
    const ids = ['a', 'b', 'c']
    const s = race(begin(ids, { gates: 3 }), ids)
    expect(s.phase).toBe('over')
    const scores = babylon.scores(s)
    expect(scores.map((x) => x.player).sort()).toEqual(['a', 'b', 'c'])
    for (const x of scores) expect(x.rank).toBeGreaterThanOrEqual(1)
    expect(scores.some((x) => x.rank === 1)).toBe(true)
    for (const id of ids) {
      const run = s.runs[id]
      expect(run?.stage === 'won' || run?.stage === 'lost').toBe(true)
      expect(scores.find((x) => x.player === id)?.score).toBe(run?.stats.points)
    }
  })

  test('the log numbers its lines one after another, and a view keeps the seed and the draw order secret', () => {
    const ids = ['a', 'b']
    let s = begin(ids, { gates: 3 })
    const ctx = ctxOf(ids)
    for (let i = 0; i < 40; i++) {
      const run = s.runs.a
      if (!run || run.stage === 'lost' || run.stage === 'won') break
      const next = babylon.act(s, ctx, 'a', botAction(run))
      if (isRefusal(next)) throw new Error(next.error)
      s = next
    }
    const lines = s.logs.a ?? []
    for (let i = 1; i < lines.length; i++) expect(lines[i]?.n).toBe((lines[i - 1]?.n ?? 0) + 1)
    const { view } = babylon.view(s, ctx, 'a')
    expect(view.run && 'seed' in view.run).toBe(false)
    expect(view.run && 'draw' in view.run).toBe(false)
    expect(view.run?.pile.length).toBe(s.runs.a?.draw.length)
    expect([...(view.run?.pile ?? [])]).toEqual([...(view.run?.pile ?? [])].sort((x, y) => x - y))
  })

  test('a player moves only their own run; one not dealt in watches', () => {
    const ids = ['a', 'b']
    const s = begin(ids, { gates: 3 })
    const ctx = ctxOf([...ids, 'late'])
    expect(isRefusal(babylon.act(s, ctx, 'late', { type: 'fight' }))).toBe(true)
    const next = babylon.act(s, ctx, 'a', { type: 'fight' })
    if (isRefusal(next)) throw new Error(next.error)
    expect(next.runs.b?.stage).toBe('map')
    const { view } = babylon.view(next, ctx, 'late')
    expect(view.you).toBeNull()
    expect(view.run).toBeNull()
    expect(view.racers.length).toBe(2)
  })

  test('only a run alone goes past its last gate', () => {
    const room = begin(['a', 'b'], { gates: 3 })
    const refused = babylon.act({ ...room, runs: { ...room.runs, a: { ...(room.runs.a ?? ({} as never)), stage: 'won' } } }, ctxOf(['a', 'b']), 'a', { type: 'endless' })
    expect(isRefusal(refused)).toBe(true)
  })

  test('a run alone is over only once lost', () => {
    const s = race(begin(['solo'], { solo: true }), ['solo'])
    const run = s.runs.solo
    expect(run?.stage === 'won' || run?.stage === 'lost').toBe(true)
    if (run?.stage === 'lost') expect(s.phase).toBe('over')
    else expect(s.phase).toBe('playing')
  })

  test('the state survives JSON (the host page saves it)', () => {
    const ids = ['a', 'b']
    const s = race(begin(ids, { gates: 3 }), ids, 30)
    const back = babylon.revive?.(JSON.parse(JSON.stringify(s)))
    expect(back).toEqual(s)
  })
})
