import { ludo } from '../engine/games/ludo'
import type { LudoState } from '../engine/games/ludo/rules'
import type { Ctx } from '../engine/engine'
import type { LudoEvent, LudoOptions } from '../shared/protocol'
import { DEFAULT_RULES, type HouseRules } from '../shared/ludo'
import { applyEvent, EMPTY, sameShown, shownOf, type Shown } from '../shared/shown'
import { setRandomSource } from '../shared/random'

/** A seeded source (mulberry32): the same seed, the same game. */
export function seeded(seed: number): (n: number) => number {
  let a = seed >>> 0
  return (n: number) => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    const r = ((t ^ (t >>> 14)) >>> 0) / 4294967296
    return Math.floor(r * n)
  }
}

export const withSeed = <T>(seed: number, fn: () => T): T => {
  setRandomSource(seeded(seed))
  try {
    return fn()
  } finally {
    setRandomSource(null)
  }
}

export const ctxOf = (ids: string[], now: number, connected: string[] = ids): Ctx => ({
  ids,
  names: Object.fromEntries(ids.map((id) => [id, id])),
  connected: new Set(connected),
  hostId: ids[0] ?? '',
  now,
})

export const soloOptions = (o: Omit<Partial<LudoOptions>, 'rules'> & { rules?: Partial<HouseRules> } = {}): LudoOptions => ({
  clock: 0,
  bots: 1,
  level: 'medium',
  local: 0,
  colour: 0,
  ...o,
  rules: { ...DEFAULT_RULES, ...o.rules },
})

export interface Played {
  state: LudoState
  events: LudoEvent[]
  steps: number
}

/**
 * Plays a game to its end the way the host's table does: the engine's own clock plays
 * every seat that is not a person on this phone, and `person` picks for the rest.
 * Every event is replayed over `shared/shown` and checked against the truth at the end.
 */
export function playOut(
  options: LudoOptions,
  ids: string[],
  person: (s: LudoState, id: string) => unknown = () => null,
  check?: (s: LudoState) => void,
  limit = 6000,
): Played {
  let now = 1_000
  let s = ludo.start(ctxOf(ids, now), options)
  const events: LudoEvent[] = s.log.map((l) => l.e)
  let seen = s.n
  let steps = 0
  while (s.phase === 'play' && steps < limit) {
    steps += 1
    const due = ludo.wakeAt?.(s) ?? null
    const ctx = ctxOf(ids, Math.max(now, due ?? now))
    let next: unknown
    if (due !== null) next = ludo.wake?.(s, ctx)
    else {
      // The seat on turn is a person's (or, on one phone, the owner's to pass round).
      const onTurn = s.seats[s.turn]?.id ?? ''
      const actor = ids.includes(onTurn) ? onTurn : (ids[0] ?? '')
      const view = ludo.view(s, ctx, actor).view
      next = ludo.act(s, ctx, actor, person(s, actor) ?? (view.can.roll ? { type: 'roll' } : { type: 'move', pawn: view.can.move[0] }))
    }
    if (typeof next === 'object' && next !== null && 'error' in next) throw new Error(`refused: ${(next as { error: string }).error}`)
    s = next as LudoState
    now = ctx.now
    for (const l of s.log) if (l.n > seen) events.push(l.e)
    seen = s.n
    check?.(s)
  }
  return { state: s, events, steps }
}

/** The events replayed from nothing: what a phone that watched the whole game shows. */
export function replay(events: readonly LudoEvent[]): Shown {
  return events.reduce(applyEvent, EMPTY)
}

export function sameAsTruth(p: Played, ids: string[]): boolean {
  const view = ludo.view(p.state, ctxOf(ids, 0), ids[0] ?? '').view
  return sameShown(replay(p.events), shownOf(view))
}
