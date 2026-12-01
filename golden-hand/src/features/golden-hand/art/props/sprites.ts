// The props in pixels, drawn on the grid: the chip (12 × 12, it shows at 20 px),
// the sunburst (16 × 16), the table lamp (24 × 24).

import { angle, dist, fill, grid, offRay, plot, rowsOf, stamp } from '../pixel'

/** The money: a gold casino chip, eight cream inserts round its edge, a ring and a lit middle. */
export const CHIP: readonly string[] = (() => {
  const g = grid(12, 12)
  g.forEach((row, y) => {
    row.forEach((_, x) => {
      const d = dist(x, y, 6, 6)
      const a = angle(x, y, 6, 6)
      if (d >= 6) return
      if (d >= 5.1) plot(g, x, y, 'D')
      else if (d >= 3.4) plot(g, x, y, offRay(a, 8, 22.5) < 11 ? 'c' : a > 270 || a < 20 ? 'G' : 'g')
      else if (d >= 2.4) plot(g, x, y, 'D')
      else plot(g, x, y, 'G')
    })
  })
  return rowsOf(g)
})()

/** A deco sunburst: twelve long gold rays and twelve short deep ones round a ringed sun. */
export const SUNBURST: readonly string[] = (() => {
  const g = grid(16, 16)
  g.forEach((row, y) => {
    row.forEach((_, x) => {
      const d = dist(x, y, 8, 8)
      const a = angle(x, y, 8, 8)
      const across = (off: number) => (off * Math.PI * d) / 180
      if (d < 2.6) plot(g, x, y, 'G')
      else if (d < 3.6) plot(g, x, y, 'D')
      else if (d < 4.4) plot(g, x, y, 'g')
      else if (d <= 8.1 && across(offRay(a, 8)) < 1.05 - d * 0.06) plot(g, x, y, 'g')
      else if (d <= 6.6 && across(offRay(a, 8, 22.5)) < 0.75) plot(g, x, y, 'd')
    })
  })
  return rowsOf(g)
})()

/** An ordinary table: a green-shaded lamp hung low over an emerald felt, its light on two cards and a few chips. */
export const LAMP: readonly string[] = (() => {
  const g = grid(24, 24)
  const span = (y: number, x0: number, x1: number, ch: string) => {
    for (let x = x0; x <= x1; x++) plot(g, x, y, ch)
  }
  // the light falling from the shade
  for (let y = 10; y <= 15; y++) {
    const a = 6 - Math.floor((y - 9) / 2)
    const b = 17 + Math.floor((y - 9) / 2)
    for (let x = a; x <= b; x++) if ((x + y) % 2 === 0) plot(g, x, y, y < 13 ? 'd' : 'D')
  }
  // the table: a gold rail round the felt
  fill(g, 'd', (x, y) => ((x + 0.5 - 12) / 11.5) ** 2 + ((y + 0.5 - 18.5) / 4.6) ** 2 < 1)
  fill(g, 'f', (x, y) => ((x + 0.5 - 12) / 10) ** 2 + ((y + 0.5 - 18.3) / 3.4) ** 2 < 1)
  fill(g, 'e', (x, y) => ((x + 0.5 - 12) / 7) ** 2 + ((y + 0.5 - 18) / 2.2) ** 2 < 1)
  span(23, 6, 17, 'D')
  stamp(g, ['ccc', 'crc', 'ccc'], 7, 16)
  stamp(g, ['ccc', 'cic', 'ccc'], 11, 17)
  stamp(g, ['rr', 'gg'], 16, 17)
  // the rod, the shade, its gold rim and the glow under it
  span(0, 11, 12, 'g')
  span(1, 11, 12, 'g')
  stamp(g, ['DGGD'], 10, 2)
  const shade = [[9, 14], [7, 16], [6, 17], [5, 18], [4, 19]] as const
  shade.forEach(([a, b], i) => {
    span(3 + i, a, b, 'e')
    plot(g, a, 3 + i, 'f')
    plot(g, b, 3 + i, 'f')
    plot(g, a + 2, 3 + i, 'E')
  })
  span(3, 9, 14, 'f')
  span(8, 3, 20, 'g')
  plot(g, 3, 8, 'D')
  plot(g, 20, 8, 'D')
  span(9, 6, 17, 'G')
  return rowsOf(g)
})()
