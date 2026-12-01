import { act as runAct, newRun } from '../../../shared/run'
import type { Run } from '../../../shared/run/types'
import { GATE_COUNTS, type BabylonOptions, type GateCount, type Line } from '../../../shared/protocol'
import { randomInt } from '../../../shared/random'
import { actionOf, refuse, type Ctx, type Engine, type Result } from '../../engine'
import { isDone, ranksOf, reachOf } from './race'
import { viewOf } from './view'

// The race on the host's phone: one run per player, all from the same seed (the
// same shuffles, the same bazaar), each moved only by its own player. A run on
// this phone alone is the same race of one, eight gates long, and may go on.

export interface BabylonState {
  options: BabylonOptions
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

function options(raw: unknown): Result<BabylonOptions> {
  const o = (typeof raw === 'object' && raw !== null ? raw : {}) as Partial<Record<keyof BabylonOptions, unknown>>
  const solo = o.solo === true
  const gates = solo ? 8 : (o.gates ?? 3)
  if (!GATE_COUNTS.includes(gates as GateCount)) return refuse('اختار كم بوابة')
  return { gates: gates as GateCount, solo }
}

function start(ctx: Ctx, o: BabylonOptions): BabylonState {
  const seed = randomInt(0x7fff_ffff)
  const runs: Record<string, Run> = {}
  for (const id of ctx.ids) runs[id] = newRun({ seed, gates: o.gates })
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

function act(s: BabylonState, _ctx: Ctx, playerId: string, raw: unknown): Result<BabylonState> {
  const run = s.runs[playerId]
  if (!run) return refuse('إنت مو بهاي الجولة')
  if (s.phase === 'over') return refuse('خلصت الجولة')
  const action = actionOf(raw)
  // Only a run alone goes past its last gate.
  if (action.type === 'endless' && !s.options.solo) return refuse('بالغرفة السباق يخلص عند آخر بوابة')
  const res = runAct(run, action)
  if ('error' in res) return refuse(res.error)
  let seq = s.seq[playerId] ?? 0
  const fresh: Line[] = res.events.map((e) => ({ n: ++seq, e }))
  const log = [...(s.logs[playerId] ?? []), ...fresh].slice(-LOG_KEEP)
  const next: BabylonState = {
    ...s,
    runs: { ...s.runs, [playerId]: res.run },
    logs: { ...s.logs, [playerId]: log },
    seq: { ...s.seq, [playerId]: seq },
  }
  return next
}

/** A room's race is over once every run is lost or through its last gate; a run alone, once lost. */
function settle(s: BabylonState): BabylonState {
  if (s.phase === 'over') return s
  const runs = s.order.map((id) => s.runs[id]).filter((r): r is Run => !!r)
  const over = s.options.solo ? runs.every((r) => r.stage === 'lost') : runs.every(isDone)
  return over ? { ...s, phase: 'over' } : s
}

function scores(s: BabylonState) {
  const ranks = ranksOf(s.runs, s.order)
  return s.order.map((id) => ({ player: id, score: s.runs[id]?.stats.points ?? 0, rank: ranks[id] ?? s.order.length }))
}

export const babylon: Engine<BabylonState, BabylonOptions> = {
  id: 'babylon',
  options,
  start,
  act,
  settle,
  view: (s, ctx, id) => ({ view: viewOf(s, ctx, id), yourTurn: null }),
  revive: (saved) => saved as BabylonState,
  scores,
}

export { reachOf }
