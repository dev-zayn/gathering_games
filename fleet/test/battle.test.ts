import { describe, expect, test } from 'bun:test'
import { fleet } from '../engine/games/fleet'
import type { FleetState } from '../engine/games/fleet/rules'
import { isRefusal, type Ctx } from '../engine/engine'
import { afloatOf, botAttack, randomLayout } from '../shared/fleet'
import type { FleetOptions, FleetView, SideIx } from '../shared/protocol'
import { applyEvent, EMPTY, sameShown, shownOf, type Shown } from '../shared/shown'

// The battle as the host's table runs it: options, start, both fleets set, attacks
// until one fleet is sunk; every event replayed over shared/shown.ts must end where
// the view's truth is.

function rng(seed: number) {
  let a = seed >>> 0
  return (n: number) => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n)
  }
}

const ctxOf = (ids: string[], now = 1_000, connected = ids): Ctx => ({
  ids,
  names: Object.fromEntries(ids.map((id, i) => [id, `قائد ${String(i + 1)}`])),
  connected: new Set(connected),
  hostId: ids[0] ?? '',
  now,
})

function begin(ids: string[], raw: Partial<FleetOptions>): FleetState {
  const o = fleet.options(raw)
  if (isRefusal(o)) throw new Error(o.error)
  return fleet.settle(fleet.start(ctxOf(ids), o), ctxOf(ids))
}

function act(s: FleetState, id: string, action: unknown, ids: string[]): FleetState {
  const next = fleet.act(s, ctxOf(ids), id, action)
  if (isRefusal(next)) throw new Error(`refused: ${next.error}`)
  return fleet.settle(next, ctxOf(ids))
}

/** Plays a room's battle to the end, both sides choosing as the major would. */
function playRoom(mode: 'classic' | 'advanced', seed: number) {
  const ids = ['a', 'b']
  const r = rng(seed)
  let s = begin(ids, { mode })
  s = act(s, 'a', { type: 'ready', layout: randomLayout(r) }, ids)
  s = act(s, 'b', { type: 'ready', layout: randomLayout(r) }, ids)
  for (let i = 0; i < 400 && s.phase === 'battle'; i++) {
    const side = s.turn
    const id = s.ids[side]
    const mine = s.layouts[side]
    const attack = botAttack(s.know[side], {
      level: 'medium',
      mode,
      uses: s.uses[side],
      afloat: mine ? afloatOf(mine, s.struck[side]) : [],
      specialUsed: s.specialUsed,
      rand: r,
    })
    s = act(s, id, { type: 'attack', attack }, ids)
  }
  return { s, ids }
}

const viewFor = (s: FleetState, id: string, ids: string[]): FleetView => fleet.view(s, ctxOf(ids), id).view

describe('the battle', () => {
  test('options: classic by default, a coin for who starts, the computer only with a level', () => {
    expect(fleet.options({})).toEqual({ mode: 'classic', first: 'random', bot: null })
    expect(fleet.options({ mode: 'advanced', first: 'host', bot: { level: 'hard' } })).toEqual({ mode: 'advanced', first: 'host', bot: { level: 'hard' } })
  })

  for (const mode of ['classic', 'advanced'] as const) {
    test(`a ${mode} room battle ends with one fleet sunk, and every phone's theatre ends at the truth`, () => {
      for (let seed = 1; seed <= 12; seed++) {
        const { s, ids } = playRoom(mode, seed)
        expect(s.phase).toBe('over')
        expect(s.result?.why).toBe('fleet')
        const loser: SideIx = s.result?.winner === 0 ? 1 : 0
        const lost = s.layouts[loser]
        expect(lost && afloatOf(lost, s.struck[loser]).length).toBe(0)
        for (const id of ids) {
          const view = viewFor(s, id, ids)
          const per = mode === 'advanced' ? 3 : 1
          // The full log is kept in the state only up to LOG_KEEP; replay what a phone keeping up saw.
          let shown: Shown = EMPTY
          const lines = s.log
          if (lines[0]?.n === 1) {
            for (const l of lines) shown = applyEvent(shown, l.e, view.you, per)
            expect(sameShown(shown, shownOf(view))).toBe(true)
          }
          expect(JSON.stringify(view).length).toBeLessThan(12 * 1024)
        }
      }
    })
  }

  test("a phone never sees the other's fleet before the end, and sees it after", () => {
    const ids = ['a', 'b']
    const r = rng(7)
    let s = begin(ids, {})
    s = act(s, 'a', { type: 'ready', layout: randomLayout(r) }, ids)
    s = act(s, 'b', { type: 'ready', layout: randomLayout(r) }, ids)
    const a = viewFor(s, 'a', ids)
    expect(a.fleet).toEqual(s.layouts[0])
    expect(JSON.stringify(a)).not.toContain(JSON.stringify(s.layouts[1]))
    expect(a.reveal).toBeNull()
    const done = playRoom('classic', 7)
    const end = viewFor(done.s, 'a', done.ids)
    expect(end.reveal).toEqual(done.s.layouts[1])
  })

  test('refusals: not your turn, a cell struck twice, a special in the classic game, a second fleet', () => {
    const ids = ['a', 'b']
    const r = rng(3)
    let s = begin(ids, { first: 'host' })
    s = act(s, 'a', { type: 'ready', layout: randomLayout(r) }, ids)
    expect(isRefusal(fleet.act(s, ctxOf(ids), 'a', { type: 'ready', layout: randomLayout(r) }))).toBe(true)
    s = act(s, 'b', { type: 'ready', layout: randomLayout(r) }, ids)
    expect(s.turn).toBe(0)
    expect(isRefusal(fleet.act(s, ctxOf(ids), 'b', { type: 'attack', attack: { weapon: 'shot', cell: 0 } }))).toBe(true)
    expect(isRefusal(fleet.act(s, ctxOf(ids), 'a', { type: 'attack', attack: { weapon: 'blast', cell: 0 } }))).toBe(true)
    s = act(s, 'a', { type: 'attack', attack: { weapon: 'shot', cell: 40 } }, ids)
    expect(s.turn).toBe(1)
    s = act(s, 'b', { type: 'attack', attack: { weapon: 'shot', cell: 0 } }, ids)
    expect(isRefusal(fleet.act(s, ctxOf(ids), 'a', { type: 'attack', attack: { weapon: 'shot', cell: 40 } }))).toBe(true)
  })

  test('the advanced game: three attacks a turn, one special', () => {
    const ids = ['a', 'b']
    const r = rng(5)
    let s = begin(ids, { mode: 'advanced', first: 'host' })
    s = act(s, 'a', { type: 'ready', layout: randomLayout(r) }, ids)
    s = act(s, 'b', { type: 'ready', layout: randomLayout(r) }, ids)
    s = act(s, 'a', { type: 'attack', attack: { weapon: 'scan', cell: 40 } }, ids)
    expect(s.left).toBe(2)
    expect(isRefusal(fleet.act(s, ctxOf(ids), 'a', { type: 'attack', attack: { weapon: 'blast', cell: 0 } }))).toBe(true)
    s = act(s, 'a', { type: 'attack', attack: { weapon: 'shot', cell: 1 } }, ids)
    s = act(s, 'a', { type: 'attack', attack: { weapon: 'shot', cell: 2 } }, ids)
    expect(s.turn).toBe(1)
    expect(s.left).toBe(3)
  })

  test('against the computer: it sets its fleet at once and takes its turns when woken', () => {
    const ids = ['me']
    const r = rng(11)
    let s = begin(ids, { bot: { level: 'hard' }, first: 'guest' })
    expect(s.ready[1]).toBe(true)
    s = act(s, 'me', { type: 'ready', layout: randomLayout(r) }, ids)
    expect(s.turn).toBe(1)
    const at = fleet.wakeAt?.(s)
    expect(at).toBeGreaterThan(0)
    s = fleet.wake?.(s, ctxOf(ids, (at ?? 0) + 1)) ?? s
    expect(s.attacks[1]).toBe(1)
    expect(s.turn).toBe(0)
  })

  test('resigning ends it; a phone gone a minute lets the other claim it', () => {
    const ids = ['a', 'b']
    const r = rng(9)
    let s = begin(ids, {})
    s = act(s, 'a', { type: 'ready', layout: randomLayout(r) }, ids)
    const gone = fleet.settle(s, ctxOf(ids, 2_000, ['a']))
    expect(isRefusal(fleet.act(gone, ctxOf(ids, 30_000, ['a']), 'a', { type: 'claim' }))).toBe(true)
    const claimed = fleet.act(gone, ctxOf(ids, 70_000, ['a']), 'a', { type: 'claim' })
    if (isRefusal(claimed)) throw new Error(claimed.error)
    expect(claimed.result).toEqual({ winner: 0, why: 'away' })
    const resigned = fleet.act(s, ctxOf(ids), 'b', { type: 'resign' })
    if (isRefusal(resigned)) throw new Error(resigned.error)
    expect(resigned.result).toEqual({ winner: 0, why: 'resign' })
    expect(fleet.scores(resigned)).toEqual([
      { player: 'a', score: 1, rank: 1 },
      { player: 'b', score: 0, rank: 2 },
    ])
  })

  test('the state survives JSON (the host page saves it)', () => {
    const { s } = playRoom('advanced', 4)
    expect(fleet.revive?.(JSON.parse(JSON.stringify(s)))).toEqual(s)
  })
})
