import type { BabylonView, Racer, RunView } from '../../../shared/protocol'
import type { Run } from '../../../shared/run/types'
import type { Ctx } from '../../engine'
import type { BabylonState } from '.'
import { ranksOf, reachOf } from './race'

/** A run without its secrets: the seed and the draw pile's order. */
function runView(run: Run): RunView {
  const { seed: _seed, draw, luck: _luck, ...rest } = run
  const pile = [...draw].sort((a, b) => a - b)
  return { ...rest, pile }
}

export function viewOf(s: BabylonState, ctx: Ctx, id: string): BabylonView {
  const ranks = ranksOf(s.runs, s.order)
  const racers: Racer[] = s.order
    .map((pid) => {
      const r = s.runs[pid]
      if (!r) return null
      return {
        id: pid,
        name: ctx.names[pid] ?? '؟',
        connected: ctx.connected.has(pid),
        gate: r.gate,
        trial: r.trial,
        stage: r.stage,
        points: r.stats.points,
        best: r.stats.bestPlay,
        reach: reachOf(r),
        rank: ranks[pid] ?? s.order.length,
      }
    })
    .filter((r): r is Racer => r !== null)
    .sort((a, b) => a.rank - b.rank)
  const run = s.runs[id]
  return {
    game: 'babylon',
    phase: s.phase,
    options: s.options,
    you: run ? id : null,
    run: run ? runView(run) : null,
    log: run ? (s.logs[id] ?? []) : [],
    racers,
  }
}
