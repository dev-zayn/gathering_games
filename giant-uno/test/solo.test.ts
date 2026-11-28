import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { isRefusal } from '@engine/engine'
import { giantUno } from '@engine/games/giant-uno'
import { botStep } from '@engine/games/giant-uno/bot'
import { DECK, DECK_POINTS, handPoints } from '@shared/data/deck'
import type { RoomView, UnoHouseRule, UnoView } from '@shared/protocol'
import { BOT_NAMES } from '@/data/bot-names'
import { devScores } from '@/lib/gathering/dev-scores'
import { BOARD, BOARD_MAX, boardRows, wonPoints } from '@/lib/solo/board'
import { SoloTable, type Clock, type SoloSetup } from '@/lib/solo/solo-table'
import { count, find, table } from './helpers'

/** Timers on a clock that only moves when told: the soonest runs, and time jumps to it. */
class FakeClock implements Clock {
  t = 1_000_000
  private seq = 0
  private readonly timers = new Map<number, { at: number; fn: () => void }>()
  now = () => this.t
  after = (fn: () => void, ms: number) => {
    this.seq += 1
    this.timers.set(this.seq, { at: this.t + ms, fn })
    return this.seq
  }
  cancel = (handle: unknown) => {
    this.timers.delete(handle as number)
  }
  get pending(): number {
    return this.timers.size
  }
  /** Runs the soonest timer; false when there is none. */
  step(): boolean {
    let next: [number, { at: number; fn: () => void }] | null = null
    for (const entry of this.timers) if (!next || entry[1].at < next[1].at) next = entry
    if (!next) return false
    this.timers.delete(next[0])
    this.t = Math.max(this.t, next[1].at)
    next[1].fn()
    return true
  }
}

const ME = { id: 'ply_me', name: 'زياد' }

/** A game against the computer on a fake clock; the player moves like the computer (`plays`), or not at all. */
function solo(setup: SoloSetup, plays: boolean, names?: readonly string[]) {
  const clock = new FakeClock()
  const hands: UnoView[] = []
  const refusals: string[] = []
  let room: RoomView | null = null
  let mine: unknown = null
  const t = new SoloTable({
    setup,
    me: ME,
    clock,
    names,
    show: (r) => {
      room = r
      if (!plays) return
      // The player's next move, made after a pause; a fresh view replaces it.
      if (mine !== null) clock.cancel(mine)
      mine = null
      const step = r.view ? botStep(r.view) : null
      if (step) {
        mine = clock.after(() => {
          mine = null
          t.act(step.action)
        }, step.wait)
      }
    },
    refused: (m) => refusals.push(m),
    handOver: (v) => hands.push(v),
  })
  return { t, clock, hands, refusals, room: () => room }
}

/** Runs it to the end: no timer left before it is over is a stall. */
function finish(g: ReturnType<typeof solo>, label: string) {
  for (let steps = 0; g.t.current.phase !== 'over'; steps++) {
    if (steps > 60_000) throw new Error(`${label}: never ended`)
    if (!g.clock.step()) throw new Error(`${label}: stalled in ${g.t.current.phase}`)
    if (count(g.t.current) !== 108) throw new Error(`${label}: ${String(count(g.t.current))} cards`)
  }
}

describe('a game against the computer', () => {
  test('seats the player and the computers, named, and deals at once', () => {
    const g = solo({ bots: 3, target: 0, house: 'again' }, false, ['زياد', 'حيدر', 'سجاد', 'مرتضى'])
    g.t.open()
    const room = g.room()
    expect(room?.you).toBe(ME.id)
    expect(room?.hostId).toBe(ME.id)
    // Nobody shares the player's name.
    expect(room?.players.map((p) => p.name)).toEqual(['زياد', 'حيدر', 'سجاد', 'مرتضى'])
    expect(room?.view?.seats.filter((s) => !s.you)).toHaveLength(3)
    expect(room?.view?.hand.length).toBeGreaterThanOrEqual(7)
    expect(g.clock.pending).toBeGreaterThan(0)
    g.t.dispose()
    expect(g.clock.pending).toBe(0)
  })

  test('the default names are Iraqi players, a different table each game', () => {
    const g = solo({ bots: 5, target: 0, house: 'wild' }, false)
    g.t.open()
    const names = g.room()?.players.slice(1).map((p) => p.name) ?? []
    expect(names).toHaveLength(5)
    expect(new Set(names).size).toBe(5)
    for (const n of names) expect(BOT_NAMES).toContain(n)
  })

  const HOUSES: readonly UnoHouseRule[] = ['again', 'swap', 'hunt', 'dump', 'wild']

  test('150 games on the table: every hand played out by the computer, every card accounted for, each hand reported once', () => {
    for (let i = 0; i < 150; i++) {
      const setup: SoloSetup = { bots: 1 + (i % 5), target: i % 6 === 0 ? 200 : 0, house: HOUSES[Math.floor(i / 5) % 5] ?? 'again' }
      const g = solo(setup, true)
      g.t.open()
      finish(g, `game ${String(i)}`)
      expect(g.refusals).toEqual([])
      expect(g.hands).toHaveLength(g.t.current.handNo)
      for (const v of g.hands) {
        const result = v.result
        if (!result) throw new Error('a hand over without its result')
        const others = result.rows.filter((r) => !r.you).reduce((n, r) => n + r.points, 0)
        if (result.you) expect(wonPoints(v)).toBe(result.points)
        else expect(wonPoints(v)).toBeNull()
        if (result.you) expect(result.points).toBe(others)
        expect(result.points).toBeLessThanOrEqual(BOARD_MAX)
      }
      expect(g.room()?.view?.phase).toBe('over')
    }
  })

  test('a player who never moves: the clock moves for them, and the computer still plays', () => {
    const g = solo({ bots: 3, target: 0, house: 'again' }, false)
    g.t.open()
    for (let i = 0; i < 300 && g.t.current.phase !== 'over'; i++) {
      expect(g.clock.step()).toBe(true)
      expect(count(g.t.current)).toBe(108)
    }
    // Their timed-out turns were drawn and kept.
    expect(g.t.current.log.length).toBeGreaterThan(0)
  })

  test('put away, nobody moves and the clock stands still; back, it carries on', () => {
    const g = solo({ bots: 2, target: 0, house: 'again' }, false)
    g.t.open()
    const until = g.t.current.until
    g.t.pause()
    expect(g.clock.pending).toBe(0)
    g.clock.t += 60_000
    g.t.resume()
    expect(g.t.current.until).toBe(until + 60_000)
    expect(g.clock.pending).toBeGreaterThan(0)
  })

  test('the player’s own move is refused in words, and nothing else changes', () => {
    const g = solo({ bots: 2, target: 0, house: 'again' }, false)
    g.t.open()
    const before = g.t.current
    g.t.act({ type: 'play', card: -1 })
    expect(g.refusals.length).toBe(1)
    expect(g.t.current).toBe(before)
  })
})

describe('the points board', () => {
  test('its ceiling is the whole deck, 1220, and the manifest says so', () => {
    expect(DECK_POINTS).toBe(handPoints(DECK.map((c) => c.id)))
    expect(DECK_POINTS).toBe(1220)
    const manifest = JSON.parse(readFileSync('public/.well-known/gathering-game.json', 'utf8')) as {
      scores: { boards: { id: string; order: string; min: number; max: number }[] }
    }
    expect(manifest.scores.boards).toEqual([{ id: BOARD, order: 'high', min: 0, max: DECK_POINTS }])
  })

  test('a hand won scores what the others were left holding, a last draw two included; a hand lost scores nothing', () => {
    const R7 = find('number', 'red', 7)
    const { s, ctx } = table(3, [[find('draw2', 'red')], [find('number', 'blue', 7), find('wild')], [find('skip', 'green')]], R7, 'red')
    s.pile.push(find('number', 'green', 2), find('number', 'blue', 1))
    const out = giantUno.act(s, ctx, 'p0', { type: 'play', card: find('draw2', 'red') })
    if (isRefusal(out)) throw new Error(out.error)
    const won = giantUno.view(out, ctx, 'p0').view
    expect(wonPoints(won)).toBe(7 + 50 + 1 + 2 + 20)
    expect(wonPoints(giantUno.view(out, ctx, 'p1').view)).toBeNull()
  })

  test('a count off the board is never sent', () => {
    const { s, ctx } = table(2, [[find('number', 'red', 5)], [find('wild')]], find('number', 'red', 7), 'red')
    const out = giantUno.act(s, ctx, 'p0', { type: 'play', card: find('number', 'red', 5) })
    if (isRefusal(out)) throw new Error(out.error)
    const v = giantUno.view(out, ctx, 'p0').view
    expect(wonPoints(v)).toBe(50)
    if (!v.result) throw new Error('no result')
    expect(wonPoints({ ...v, result: { ...v.result, points: BOARD_MAX + 1 } })).toBeNull()
  })

  test('the friends’ board as the app sends it: whole rows only, best rank first', () => {
    const rows = boardRows({
      board: 'points',
      order: 'high',
      entries: [
        { id: 'b', nickname: 'نبأ', rank: 2, best: 90, plays: 1, you: false },
        { id: 'a', nickname: 'حيدر', rank: 1, best: 300, plays: 4, you: true },
        { id: 'c', rank: 3, best: 10 },
        null,
      ],
    })
    expect(rows.map((r) => r.id)).toEqual(['a', 'b'])
    expect(boardRows(null)).toEqual([])
    expect(boardRows({ entries: 'no' })).toEqual([])
  })

  test('the ?dev stand-in keeps a best and ranks it among made-up friends', async () => {
    const api = devScores({ id: 'dev_me', name: 'P1' })
    expect(await api.submit({ board: 'points', score: 200 })).toEqual({ board: 'points', score: 200, best: 200, newBest: true, plays: 1 })
    expect(await api.submit({ board: 'points', score: 120 })).toEqual({ board: 'points', score: 120, best: 200, newBest: false, plays: 2 })
    const refused = await api.submit({ board: 'points', score: Number.NaN }).then(
      () => 'sent',
      (e: unknown) => (e instanceof Error ? e.message : ''),
    )
    expect(refused).toBe('invalid_fields')
    const board = await api.board('points')
    const me = board.entries.find((e) => e.you)
    expect([me?.best, me?.rank, board.order]).toEqual([200, 2, 'high'])
    expect(board.entries.length).toBeGreaterThanOrEqual(3)
  })
})
