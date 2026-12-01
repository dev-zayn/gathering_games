// The round emblems, 16 × 16, drawn on the grid from their middle: the
// peacock's fan, the roulette wheel, the vault door.

import { angle, dist, grid, offRay, plot, rowsOf, stamp, type Grid } from '../pixel'

const C = 8

function each(g: Grid, fn: (x: number, y: number, d: number, a: number) => void): void {
  g.forEach((row, y) => {
    row.forEach((_, x) => {
      fn(x, y, dist(x, y, C, C), angle(x, y, C, C))
    })
  })
}

/** A peacock: its fan of feathers spread above, an eye at each tip, the bird standing in front. */
function peacock(): string[] {
  const g = grid(16, 16)
  const cx = 8
  const cy = 11
  g.forEach((row, y) => {
    row.forEach((_, x) => {
      const d = dist(x, y, cx, cy)
      const a = angle(x, y, cx, cy)
      if (y > 11 || (a > 80 && a < 280)) return
      if (d < 8.4) plot(g, x, y, offRay(a, 16, 0) < 4 ? 'd' : 'g')
      if (d >= 7.4 && d < 8.4) plot(g, x, y, 'G')
      if (d >= 8.4 && d < 9.2) plot(g, x, y, 'D')
    })
  })
  for (const a of [-67.5, -45, -22.5, 0, 22.5, 45, 67.5]) {
    const rad = ((a - 90) * Math.PI) / 180
    const x = Math.floor(cx + 6.6 * Math.cos(rad))
    const y = Math.floor(cy + 6.6 * Math.sin(rad))
    plot(g, x, y, 'e')
  }
  stamp(g, ['..G..', '.GGG.', '.DGD.', '..G..', '..G..', '.GGG.', 'GGgGG', 'GgggG', '.GgG.'], 6, 6)
  return rowsOf(g)
}

/** A roulette wheel from above: ruby and black pockets (one emerald), a gold bowl, the turret. */
function wheel(): string[] {
  const g = grid(16, 16)
  each(g, (x, y, d, a) => {
    if (d < 8) plot(g, x, y, 'd')
    if (d < 7.3) {
      const pocket = Math.floor(a / 22.5)
      plot(g, x, y, pocket === 0 ? 'e' : pocket % 2 === 0 ? 'r' : 'K')
    }
    if (d < 5.2) plot(g, x, y, 'g')
    if (d < 5.2 && (a > 290 || a < 20)) plot(g, x, y, 'G')
    if (d >= 7.3 && d < 8 && (a > 280 || a < 30)) plot(g, x, y, 'g')
  })
  stamp(g, ['..G..', '..G..', 'GGDGG', '..G..', '..G..'], 6, 6)
  plot(g, 11, 2, 'p')
  return rowsOf(g)
}

/** A vault door: a gold disc ringed with bolts, a four-spoke wheel and its hub, the hinges. */
function safe(): string[] {
  const g = grid(16, 16)
  each(g, (x, y, d, a) => {
    if (d < 8) plot(g, x, y, 'D')
    if (d < 7.2) plot(g, x, y, a > 270 || a < 30 ? 'G' : 'g')
    if (d >= 5.4 && d < 6.2) plot(g, x, y, 'd')
    if (d >= 6.3 && d < 7.2 && offRay(a, 8, 22.5) < 8) plot(g, x, y, 'D')
  })
  stamp(g, ['GD...DG', 'DDD.DDD', '.DDGDD.', '..GKG..', '.DDGDD.', 'DDD.DDD', 'GD...DG'], 5, 5)
  for (const [x, y] of [[0, 5], [0, 6], [0, 9], [0, 10]] as const) plot(g, x, y, 'd')
  return rowsOf(g)
}

export const RADIAL = { peacock: peacock(), wheel: wheel(), safe: safe() }
