// A dealer's tile in pixels (32 × 32): black lacquer in a gold frame with
// notched (stepped) corners, a dark halo ringed in gold behind the head, and the
// bust in gold line and fill. Built once per dealer and kept.

import type { DealerId } from '@shared/run/types'
import { dist, fill, grid, plot, rowsOf, stamp, type Grid } from '../pixel'
import { BUSTS_A } from './busts-a'
import { BUSTS_B } from './busts-b'

const S = 32
const BUSTS = { ...BUSTS_A, ...BUSTS_B }

/** The outline of the square `inset` in from the edge, its corners notched by `step`. */
function notched(g: Grid, inset: number, step: number, ch: string): void {
  const lo = inset
  const hi = S - 1 - inset
  for (let i = lo + step; i <= hi - step; i++) {
    plot(g, i, lo, ch)
    plot(g, i, hi, ch)
    plot(g, lo, i, ch)
    plot(g, hi, i, ch)
  }
  for (let k = 0; k <= step; k++) {
    for (const [x, y] of [[lo + step, lo + k], [lo + k, lo + step], [hi - step, lo + k], [hi - k, lo + step], [lo + step, hi - k], [lo + k, hi - step], [hi - step, hi - k], [hi - k, hi - step]] as const) plot(g, x, y, ch)
  }
}

const built = new Map<DealerId, readonly string[]>()

export function dealerRows(id: DealerId): readonly string[] {
  const known = built.get(id)
  if (known) return known
  const g = grid(S, S)
  const cut = (x: number, y: number) => Math.min(x, S - 1 - x) + Math.min(y, S - 1 - y) < 2 && Math.min(x, S - 1 - x) < 2 && Math.min(y, S - 1 - y) < 2
  fill(g, 'K', (x, y) => !(Math.min(x, S - 1 - x) < 2 && Math.min(y, S - 1 - y) < 2 && cut(x, y)))
  fill(g, 'k', (x, y) => x >= 3 && x <= S - 4 && y >= 3 && y <= S - 4)
  fill(g, 'q', (x, y) => x >= 3 && x <= S - 4 && y >= 3 && y <= S - 4 && dist(x, y, 16, 14) < 10)
  fill(g, 'D', (x, y) => x >= 3 && x <= S - 4 && y >= 3 && y <= S - 4 && dist(x, y, 16, 14) >= 10 && dist(x, y, 16, 14) < 11)
  for (const [rows, x, y] of BUSTS[id]) stamp(g, rows, x + 3, y + 3)
  // keep the bust inside the frame
  fill(g, 'K', (x, y) => (x < 3 || x > S - 4 || y < 3 || y > S - 4) && !(Math.min(x, S - 1 - x) < 2 && Math.min(y, S - 1 - y) < 2 && cut(x, y)))
  notched(g, 0, 2, 'd')
  notched(g, 2, 2, 'g')
  for (const [x, y] of [[16, 0], [15, 0], [16, S - 1], [15, S - 1], [0, 15], [0, 16], [S - 1, 15], [S - 1, 16]] as const) plot(g, x, y, 'G')
  const rows = rowsOf(g)
  built.set(id, rows)
  return rows
}
