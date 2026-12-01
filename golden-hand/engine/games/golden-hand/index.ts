import { act as runAct, newRun } from '../../../shared/run'
import type { Run } from '../../../shared/run/types'
import { FLOOR_COUNTS, type GoldenOptions, type FloorCount, type Line } from '../../../shared/protocol'
import { randomInt } from '../../../shared/random'
import { actionOf, refuse, type Ctx, type Engine, type Result } from '../../engine'
import { isDone, ranksOf, reachOf } from './race'
import { viewOf } from './view'

// The race on the host's phone: one run per player, all from the same seed (the
// same shuffles, the same shop), each moved only by its own player. A run on
// this phone alone is the same race of one, eight floors long, and may go on.

export interface GoldenState {
  options: GoldenOptions
  seed: number
  /** Everyone dealt in, in join order. */
  order: string[]
  runs: Record<string, Run>
  /** Each run's newest events. */
  logs: Record<string, Line[]>
  /** Each run's last event number. */
  seq: Record<string, number>
  phase: 'playing' | 'over'
}

/** Events kept per run: enough for a phone that missed a view to play the last move. */
const LOG_KEEP = 10

function options(raw: unknown): Result<GoldenOptions> {
  const o = (typeof raw === 'object' && raw !== null ? raw : {}) as Partial<Record<keyof GoldenOptions, unknown>>
  const solo = o.solo === true
  const floors = solo ? 8 : (o.floors ?? 3)
  if (!FLOOR_COUNTS.includes(floors as FloorCount)) return refuse('اختر عدد الطوابق')
  return { floors: floors as FloorCount, solo }
}

function start(ctx: Ctx, o: GoldenOptions): GoldenState {
  const seed = randomInt(0x7fff_ffff)
  const runs: Record<string, Run> = {}
  for (const id of ctx.ids) runs[id] = newRun({ seed, floors: o.floors })
  return {
    options: o,
    seed,
    order: [...ctx.ids],
    runs,
    logs: Object.fromEntries(ctx.ids.map((id) => [id, []])),
    seq: Object.fromEntries(ctx.ids.map((id) => [id, 0])),
    phase: 'playing',
  }
}

function act(s: GoldenState, _ctx: Ctx, playerId: string, raw: unknown): Result<GoldenState> {
  const run = s.runs[playerId]
  if (!run) return refuse('لست في هذه الجولة')
  if (s.phase === 'over') return refuse('انتهت الجولة')
  const action = actionOf(raw)
  // Only a run alone goes past its last floor.
  if (action.type === 'endless' && !s.options.solo) return refuse('في الغرفة ينتهي السباق عند آخر طابق')
  const res = runAct(run, action)
  if ('error' in res) return refuse(res.error)
  let seq = s.seq[playerId] ?? 0
  const fresh: Line[] = res.events.map((e) => ({ n: ++seq, e }))
  const log = [...(s.logs[playerId] ?? []), ...fresh].slice(-LOG_KEEP)
  const next: GoldenState = {
    ...s,
    runs: { ...s.runs, [playerId]: res.run },
    logs: { ...s.logs, [playerId]: log },
    seq: { ...s.seq, [playerId]: seq },
  }
  return next
}

/** A room's race is over once every run is lost or through its last floor; a run alone, once lost. */
function settle(s: GoldenState): GoldenState {
  if (s.phase === 'over') return s
  const runs = s.order.map((id) => s.runs[id]).filter((r): r is Run => !!r)
  const over = s.options.solo ? runs.every((r) => r.stage === 'lost') : runs.every(isDone)
  return over ? { ...s, phase: 'over' } : s
}

function scores(s: GoldenState) {
  const ranks = ranksOf(s.runs, s.order)
  return s.order.map((id) => ({ player: id, score: s.runs[id]?.stats.points ?? 0, rank: ranks[id] ?? s.order.length }))
}

export const goldenHand: Engine<GoldenState, GoldenOptions> = {
  id: 'golden-hand',
  options,
  start,
  act,
  settle,
  view: (s, ctx, id) => ({ view: viewOf(s, ctx, id), yourTurn: null }),
  revive: (saved) => saved as GoldenState,
  scores,
}

export { reachOf }
