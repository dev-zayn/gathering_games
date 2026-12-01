import type { GoldenView, Racer, RunView } from '../../../shared/protocol'
import type { Run } from '../../../shared/run/types'
import type { Ctx } from '../../engine'
import type { GoldenState } from '.'
import { ranksOf, reachOf } from './race'

/** A run without its secrets: the seed and the draw pile's order. */
function runView(run: Run): RunView {
  const { seed: _seed, draw, luck: _luck, ...rest } = run
  const pile = [...draw].sort((a, b) => a - b)
  return { ...rest, pile }
}

export function viewOf(s: GoldenState, ctx: Ctx, id: string): GoldenView {
  const ranks = ranksOf(s.runs, s.order)
  const racers: Racer[] = s.order
    .map((pid) => {
      const r = s.runs[pid]
      if (!r) return null
      return {
        id: pid,
        name: ctx.names[pid] ?? '؟',
        connected: ctx.connected.has(pid),
        floor: r.floor,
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
    game: 'golden-hand',
    phase: s.phase,
    options: s.options,
    you: run ? id : null,
    run: run ? runView(run) : null,
    log: run ? (s.logs[id] ?? []) : [],
    racers,
  }
}
