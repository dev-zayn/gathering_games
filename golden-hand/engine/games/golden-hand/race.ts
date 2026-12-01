// Where each run stands in the race: trials passed, then points.

import type { Run } from '../../../shared/run/types'

/** Trials behind the run: fought and beaten, or slipped past. */
export function reachOf(run: Run): number {
  const beaten = run.stage === 'cashout' || run.stage === 'shop' || run.stage === 'won' ? 1 : 0
  return (run.floor - 1) * 3 + run.trial + beaten
}

/** The run can move no more: lost, or every floor open (a room's run never goes on). */
export const isDone = (run: Run): boolean => run.stage === 'lost' || run.stage === 'won'

/** Each player's rank, 1 the furthest; the same reach and points share a rank. */
export function ranksOf(runs: Readonly<Record<string, Run>>, ids: readonly string[]): Record<string, number> {
  const key = (id: string) => {
    const r = runs[id]
    return r ? [reachOf(r), r.stats.points] : [-1, -1]
  }
  const ranks: Record<string, number> = {}
  for (const id of ids) {
    const [reach = 0, points = 0] = key(id)
    ranks[id] =
      1 +
      ids.filter((o) => {
        const [or = 0, op = 0] = key(o)
        return or > reach || (or === reach && op > points)
      }).length
  }
  return ranks
}
