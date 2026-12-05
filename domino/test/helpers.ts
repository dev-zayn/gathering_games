import { domino } from '../engine/games/domino'
import type { DominoState } from '../engine/games/domino/rules'
import type { Ctx } from '../engine/engine'
import type { DominoEvent, DominoOptions, DominoView } from '../shared/protocol'
import type { HouseRules } from '../shared/domino'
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

export const RULES: HouseRules = { kind: 'draw', target: 100, teams: false }

export const soloOptions = (o: Omit<Partial<DominoOptions>, 'rules'> & { rules?: Partial<HouseRules> } = {}): DominoOptions => ({
  clock: 0,
  bots: 1,
  level: 'medium',
  local: 0,
  onePhone: true,
  ...o,
  rules: { ...RULES, ...o.rules },
})

export const roomOptions = (o: Omit<Partial<DominoOptions>, 'rules'> & { rules?: Partial<HouseRules> } = {}): DominoOptions => ({
  ...soloOptions({ bots: 0, ...o }),
  onePhone: false,
  local: 0,
})

export interface Played {
  state: DominoState
  /** The events as the watching phone (`ids[0]`) was sent them, every one, in order. */
  events: DominoEvent[]
  steps: number
}

type Person = (s: DominoState, id: string, view: DominoView) => unknown

/**
 * Plays a match to its end the way the host's table does: the engine's own clock plays
 * every seat that is not a person (and deals the next round in a room), and `person` picks
 * for the rest (by default the first play it has). The first phone's view is read after
 * every step and its log collected, as its director would be handed it: no line may be
 * missed. `check` sees every state.
 */
export function playOut(options: DominoOptions, ids: string[], person?: Person, check?: (s: DominoState) => void, limit = 4000): Played {
  const watcher = ids[0] ?? ''
  let now = 1_000
  let s = domino.start(ctxOf(ids, now), options)
  const first = domino.view(s, ctxOf(ids, now), watcher).view
  const events: DominoEvent[] = first.log.map((l) => l.e)
  if (first.log[0]?.n !== 1) throw new Error('the first view does not start at the first line')
  let seen = s.n
  let steps = 0
  while (s.phase !== 'over' && steps < limit) {
    steps += 1
    const due = domino.wakeAt?.(s) ?? null
    const ctx = ctxOf(ids, Math.max(now, due ?? now))
    let next: unknown
    if (due !== null) next = domino.wake?.(s, ctx)
    else if (s.phase === 'round') next = domino.act(s, ctx, ids[0] ?? '', { type: 'next' })
    else {
      // The seat on turn is a person's (or, on one phone, the owner's to pass round).
      const onTurn = s.seats[s.turn]?.id ?? ''
      const actor = ids.includes(onTurn) ? onTurn : (ids[0] ?? '')
      const view = domino.view(s, ctx, actor).view
      const p = view.can.play[0]
      next = domino.act(s, ctx, actor, person?.(s, actor, view) ?? { type: 'play', tile: p?.tile, end: p?.end })
    }
    if (typeof next === 'object' && next !== null && 'error' in next) throw new Error(`refused: ${(next as { error: string }).error}`)
    s = next as DominoState
    now = ctx.now
    const log = domino.view(s, ctxOf(ids, now), watcher).view.log
    const fresh = log.filter((l) => l.n > seen)
    if (fresh.length > 0 && fresh[0]?.n !== seen + 1) throw new Error(`a view skipped lines ${String(seen + 1)}–${String((fresh[0]?.n ?? 0) - 1)}`)
    for (const l of fresh) events.push(l.e)
    seen = s.n
    check?.(s)
  }
  return { state: s, events, steps }
}

/** The events replayed from nothing: what a phone that watched the whole match shows. */
export function replay(events: readonly DominoEvent[]): Shown {
  return events.reduce(applyEvent, EMPTY)
}

export function sameAsTruth(p: Played, ids: string[]): boolean {
  const view = domino.view(p.state, ctxOf(ids, 0), ids[0] ?? '').view
  const ok = sameShown(replay(p.events), shownOf(view))
  if (!ok) console.error(JSON.stringify(replay(p.events)), '\n', JSON.stringify(shownOf(view)))
  return ok
}
