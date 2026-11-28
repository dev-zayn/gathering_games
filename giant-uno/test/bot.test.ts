import { describe, expect, test } from 'bun:test'
import { isRefusal, type Ctx } from '@engine/engine'
import { giantUno } from '@engine/games/giant-uno'
import {
  CATCH_MS,
  EXPOSED_MS,
  LATE_MS,
  MOVE_MS,
  THINK_MS,
  botStep,
  heldOdds,
  type BotAction,
  type BotStep,
} from '@engine/games/giant-uno/bot'
import type { State } from '@engine/games/giant-uno/rules'
import { COLORS } from '@shared/data/deck'
import type { UnoHouseRule, UnoOptions, UnoView } from '@shared/protocol'
import { ONE, count, ctxOf, find, table } from './helpers'

const view = (s: State, ctx: Ctx, id: string): UnoView => giantUno.view(s, ctx, id).view
/** A roll that always comes up the same: 0 does everything that has odds, 0.99 nothing. */
const always = (x: number) => () => x
const within = (wait: number, [lo, hi]: readonly [number, number]) => wait >= lo && wait <= hi

function act(s: State, ctx: Ctx, who: string, action: unknown): State {
  const next = giantUno.act(s, ctx, who, action)
  if (isRefusal(next)) throw new Error(`${who} ${JSON.stringify(action)} refused: ${next.error}`)
  return next
}

const R3 = find('number', 'red', 3)
const R5 = find('number', 'red', 5)
const R6 = find('number', 'red', 6)
const R7 = find('number', 'red', 7)
const R9 = find('number', 'red', 9)
const R2X = find('draw2', 'red')
const B1 = find('number', 'blue', 1)
const B2 = find('number', 'blue', 2)
const B3 = find('number', 'blue', 3)
const B7 = find('number', 'blue', 7)
const G1 = find('number', 'green', 1)
const G2 = find('number', 'green', 2)
const G3 = find('number', 'green', 3)
const Y3 = find('number', 'yellow', 3)
const Y5 = find('number', 'yellow', 5)
const WILD = find('wild')
const W4 = find('wild4')
const CUSTOM = find('custom')

describe('the computer plays', () => {
  test('a card that fits, the one that keeps it in the colour it holds most', () => {
    const { s, ctx } = table(3, [[R5, B7, B1, B3], [Y3, G1, G2], [Y5, G3]], R7, 'red')
    const step = botStep(view(s, ctx, 'p0'), always(0.5))
    expect(step?.action).toEqual({ type: 'play', card: B7 })
    act(s, ctx, 'p0', step?.action)
  })

  test('saves its draw two, and turns it on a player about to go out', () => {
    const calm = table(3, [[R6, R2X, R3, G1], [B1, B2, B3, Y3, Y5], [G2, G3]], R7, 'red')
    expect(botStep(view(calm.s, calm.ctx, 'p0'), always(0.5))?.action).toEqual({ type: 'play', card: R6 })
    const close = table(3, [[R6, R2X, R3, G1], [B1], [G2, G3]], R7, 'red')
    expect(botStep(view(close.s, close.ctx, 'p0'), always(0.5))?.action).toEqual({ type: 'play', card: R2X })
  })

  test('a wild: the colour it holds most', () => {
    const { s, ctx } = table(3, [[WILD, B1, B2, G3], [Y3], [Y5]], R7, 'red')
    expect(botStep(view(s, ctx, 'p0'), always(0.5))?.action).toEqual({ type: 'play', card: WILD, color: 'blue' })
  })

  test('a Draw Four only holding none of the colour, or as a bluff against a player about to go out', () => {
    const fair = table(3, [[W4, G2, G3], [Y3, B1, B2], [Y5]], R7, 'red')
    expect(botStep(view(fair.s, fair.ctx, 'p0'), always(0.5))?.action).toEqual({ type: 'play', card: W4, color: 'green' })
    const holding = table(3, [[W4, R5, G2, G3], [Y3], [Y5, B1]], R7, 'red')
    expect(botStep(view(holding.s, holding.ctx, 'p0'), always(0.99))?.action).toEqual({ type: 'play', card: R5 })
    expect(botStep(view(holding.s, holding.ctx, 'p0'), always(0))?.action).toEqual({ type: 'play', card: W4, color: 'green' })
  })

  test('the first colour, when a wild opened the pile: the one it holds most', () => {
    const { s, ctx } = table(3, [[R5], [B1, B7, G2, B3], [Y3]], WILD, 'red')
    s.phase = 'color'
    s.turn = 1
    const step = botStep(view(s, ctx, 'p1'), always(0.5))
    expect(step?.action).toEqual({ type: 'color', color: 'blue' })
    expect(within(step?.wait ?? 0, THINK_MS)).toBe(true)
    act(s, ctx, 'p1', step?.action)
  })

  test('draws when nothing fits; plays the card drawn, or passes on one it will not play', () => {
    const { s, ctx } = table(3, [[G2, Y3], [B1], [Y5]], R7, 'red')
    s.pile.push(R9)
    expect(botStep(view(s, ctx, 'p0'), always(0.5))?.action).toEqual({ type: 'draw' })
    const drawn = act(s, ctx, 'p0', { type: 'draw' })
    expect(botStep(view(drawn, ctx, 'p0'), always(0.5))?.action).toEqual({ type: 'play', card: R9 })

    const bluff = table(3, [[W4, R5, G2], [B1, B2, B3], [Y5]], R7, 'red')
    bluff.s.drawn = W4
    expect(botStep(view(bluff.s, bluff.ctx, 'p0'), always(0.99))?.action).toEqual({ type: 'pass' })
  })

  test('the house rule: swaps with the fewest cards, never for a bigger hand; dumps a colour', () => {
    const swap: UnoOptions = { ...ONE, house: 'swap' }
    const good = table(3, [[CUSTOM, R5, B1, B2, G3], [Y3], [B7, G2, Y5]], R7, 'red', swap)
    expect(botStep(view(good.s, good.ctx, 'p0'), always(0.5))?.action).toEqual({ type: 'play', card: CUSTOM, color: 'blue', target: 'p1' })
    const bad = table(3, [[CUSTOM, R5, G2], [Y3, B7, G3], [B1, Y5, B2]], R7, 'red', swap)
    expect(botStep(view(bad.s, bad.ctx, 'p0'), always(0.5))?.action).toEqual({ type: 'play', card: R5 })

    const dump = table(3, [[CUSTOM, B1, B2, B3, R5], [Y3], [Y5]], R7, 'red', { ...ONE, house: 'dump' })
    expect(botStep(view(dump.s, dump.ctx, 'p0'), always(0.5))?.action).toEqual({ type: 'play', card: CUSTOM, color: 'blue' })
  })
})

describe('«وحدة!»', () => {
  test('said before going down to one, unless it slips the mind', () => {
    const { s, ctx } = table(3, [[R5, G2], [B1, B2], [Y5, Y3]], R7, 'red')
    expect(botStep(view(s, ctx, 'p0'), always(0.99))?.action).toEqual({ type: 'call' })
    const called = act(s, ctx, 'p0', { type: 'call' })
    expect(botStep(view(called, ctx, 'p0'), always(0.99))?.action).toEqual({ type: 'play', card: R5 })
    expect(botStep(view(s, ctx, 'p0'), always(0))?.action).toEqual({ type: 'play', card: R5 })
  })

  test('forgot: the others may catch it, it may say it late, and the move waits for them', () => {
    const { s, ctx } = table(3, [[R5, G2], [R3, B2, B7], [Y5, Y3]], R7, 'red')
    const down = act(s, ctx, 'p0', { type: 'play', card: R5 })
    expect(down.exposed).toBe('p0')
    const caught = botStep(view(down, ctx, 'p2'), always(0))
    expect(caught?.action).toEqual({ type: 'catch', who: 'p0' })
    expect(within(caught?.wait ?? 0, CATCH_MS)).toBe(true)
    expect(botStep(view(down, ctx, 'p2'), always(0.99))).toBeNull()

    const late = botStep(view(down, ctx, 'p0'), always(0))
    expect(late?.action).toEqual({ type: 'call' })
    expect(within(late?.wait ?? 0, LATE_MS)).toBe(true)

    const next = botStep(view(down, ctx, 'p1'), always(0.99))
    expect(next?.action.type).toBe('play')
    expect(within(next?.wait ?? 0, EXPOSED_MS)).toBe(true)
  })
})

describe('a Draw Four on the computer', () => {
  function facing(held: number[]) {
    const { s, ctx } = table(3, [[W4, ...held], [Y3, Y5], [B1]], R7, 'red')
    return { s: act(s, ctx, 'p0', { type: 'play', card: W4, color: 'blue' }), ctx }
  }

  test('is challenged only when the player most likely held the colour', () => {
    const many = facing([G1, G2, G3, B1, B2, B3])
    expect(heldOdds(view(many.s, many.ctx, 'p1'))).toBeGreaterThan(0.7)
    const step = botStep(view(many.s, many.ctx, 'p1'), always(0.5))
    expect(step?.action).toEqual({ type: 'challenge' })
    expect(within(step?.wait ?? 0, THINK_MS)).toBe(true)

    const few = facing([G1])
    expect(botStep(view(few.s, few.ctx, 'p1'), always(0.5))?.action).toEqual({ type: 'accept' })
  })
})

describe('the pace and the quiet', () => {
  test('a move waits like a person: never instant', () => {
    const { s, ctx } = table(3, [[R5, B7, B1], [Y3], [Y5]], R7, 'red')
    expect(botStep(view(s, ctx, 'p0'), always(0))?.wait).toBe(MOVE_MS[0])
    expect(within(botStep(view(s, ctx, 'p0'), always(0.999))?.wait ?? 0, MOVE_MS)).toBe(true)
  })

  test('nothing to do: not its move, between hands, the game over', () => {
    const { s, ctx } = table(3, [[R5, B7, B1], [Y3, G2], [Y5]], R7, 'red')
    expect(botStep(view(s, ctx, 'p1'), always(0))).toBeNull()
    expect(botStep(view({ ...s, phase: 'between' }, ctx, 'p0'), always(0))).toBeNull()
    expect(botStep(view({ ...s, phase: 'over' }, ctx, 'p0'), always(0))).toBeNull()
  })
})

describe('games against the computer, played out', () => {
  /**
   * p0, the player: played like the computer, or slow (one move in five
   * left to the clock: drawn and kept, the four taken, the colour called
   * for them), or careless. A player who never moves at all hoards a card
   * a turn until nothing is left to draw: that table waits on them, as a
   * room's would, and is not the computer's to end.
   */
  type Human = 'bot' | 'slow' | 'careless'
  const HOUSES: readonly UnoHouseRule[] = ['again', 'swap', 'hunt', 'dump', 'wild']

  /** p0 as a careless person would play: on their own move only, the call forgotten half the time. */
  function careless(v: UnoView): BotStep | null {
    const me = v.seats.find((s) => s.you)
    const live = v.phase === 'play' || v.phase === 'color' || v.phase === 'challenge'
    if (!me || !live || v.turn !== me.id) return null
    const color = COLORS[Math.floor(Math.random() * 4)] ?? 'red'
    let action: BotAction
    if (v.canCall && Math.random() < 0.5) action = { type: 'call' }
    else if (v.phase === 'color') action = { type: 'color', color }
    else if (v.phase === 'challenge') action = { type: Math.random() < 0.5 ? 'challenge' : 'accept' }
    else if (v.playable.length > 0 && Math.random() < 0.85) {
      const card = v.playable[Math.floor(Math.random() * v.playable.length)] ?? 0
      action = { type: 'play', card, color, target: v.seats.find((s) => !s.you)?.id ?? '' }
    } else action = { type: v.drawn !== null ? 'pass' : 'draw' }
    return { action, wait: 1000 }
  }

  /** What the computer decided, by kind: every decision the engine can ask of a seat should turn up. */
  function kindOf(a: BotAction, v: UnoView): string {
    if (a.type !== 'play') return a.type
    if (a.target) return 'play:swap'
    if (a.color) return 'play:wild'
    return v.drawn !== null ? 'play:drawn' : 'play'
  }

  function playOut(g: number, kinds: Set<string>, waits: number[]): State {
    const n = 2 + (g % 5)
    const ctx = ctxOf(n)
    const opts: UnoOptions = { target: g % 4 === 0 ? 200 : 0, scoring: 'winner', house: HOUSES[Math.floor(g / 5) % 5] ?? 'again' }
    const human = (['bot', 'slow', 'careless'] as const satisfies readonly Human[])[g % 3] ?? 'bot'
    let now = ctx.now
    let s = giantUno.start(ctx, opts)
    for (let moves = 0; s.phase !== 'over'; moves++) {
      if (moves > 20_000) throw new Error(`game ${String(g)} never ended`)
      const at = { ...ctx, now }
      let best: { who: string; step: BotStep; v: UnoView } | null = null
      for (const id of ctx.ids) {
        const v = view(s, at, id)
        const slow = human === 'slow' && v.turn === 'p0' && s.n % 5 === 0
        const step = id !== 'p0' || human !== 'careless' ? (id === 'p0' && slow ? null : botStep(v)) : careless(v)
        if (step && (!best || step.wait < best.step.wait)) best = { who: id, step, v }
      }
      if (best && now + best.step.wait < s.until) {
        now += best.step.wait
        const next = giantUno.act(s, { ...ctx, now }, best.who, best.step.action)
        if (isRefusal(next)) throw new Error(`game ${String(g)}: ${best.who} ${JSON.stringify(best.step.action)} refused: ${next.error}`)
        if (best.who !== 'p0' || human !== 'careless') {
          kinds.add(kindOf(best.step.action, best.v))
          waits.push(best.step.wait)
        }
        s = next
      } else {
        // Nobody moves before the clock: it plays the move (or deals the next hand).
        now = Math.max(now, s.until)
        if (!giantUno.wake) throw new Error('no clock')
        s = giantUno.wake(s, { ...ctx, now })
      }
      if (count(s) !== 108) throw new Error(`game ${String(g)}: ${String(count(s))} cards`)
    }
    return s
  }

  test('400 games, one to five computers, every house rule: never refused, never stalled, 108 cards throughout', () => {
    const kinds = new Set<string>()
    const waits: number[] = []
    for (let g = 0; g < 400; g++) {
      const s = playOut(g, kinds, waits)
      expect(s.result?.winner).toBeDefined()
      expect(giantUno.view(s, ctxOf(s.ids.length), 'p0').view.winners.length).toBeGreaterThan(0)
    }
    // A pass after drawing is rare in play (a card drawn it will not play): the scripted hands above make one.
    for (const kind of ['play', 'play:wild', 'play:swap', 'play:drawn', 'draw', 'color', 'call', 'catch', 'accept', 'challenge']) {
      expect([kind, kinds.has(kind)]).toEqual([kind, true])
    }
    expect(Math.min(...waits)).toBeGreaterThanOrEqual(MOVE_MS[0])
    expect(Math.max(...waits)).toBeLessThanOrEqual(EXPOSED_MS[1])
  })
})
