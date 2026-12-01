// A card's back in pixels (25 × 35): black lacquer in a gold frame, a gold
// sunburst inside a lozenge, quarter fans in the corners, pinstripes down the sides.

import { angle, dist, fill, grid, line, offRay, plot, rowsOf } from '../pixel'

const W = 25
const H = 35
const g = grid(W, H)
const corner = (x: number, y: number) => (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
fill(g, 'K', (x, y) => !corner(x, y))
fill(g, 'd', (x, y) => !corner(x, y) && (x === 0 || x === W - 1 || y === 0 || y === H - 1))
fill(g, 'g', (x, y) => (x === 2 || x === W - 3) && y >= 2 && y <= H - 3)
fill(g, 'g', (x, y) => (y === 2 || y === H - 3) && x >= 2 && x <= W - 3)
fill(g, 'k', (x, y) => x >= 3 && x <= W - 4 && y >= 3 && y <= H - 4)
// pinstripes and corner fans
fill(g, 'D', (x, y) => (x === 4 || x === W - 5) && y >= 10 && y <= H - 11)
for (const [cx, cy, from] of [[3, 3, 90], [W - 4, 3, 180], [W - 4, H - 4, 270], [3, H - 4, 0]] as const) {
  for (const a of [from + 15, from + 45, from + 75]) {
    const r = 4.6
    const rad = ((a - 90) * Math.PI) / 180
    line(g, cx, cy, Math.round(cx + r * Math.cos(rad)), Math.round(cy + r * Math.sin(rad)), 'd')
  }
  plot(g, cx, cy, 'g')
}
// the lozenge
fill(g, 'K', (x, y) => Math.abs(x - 12) / 9.5 + Math.abs(y - 17) / 13.5 < 1)
line(g, 12, 3, 21, 17, 'g')
line(g, 21, 17, 12, 31, 'g')
line(g, 12, 31, 3, 17, 'g')
line(g, 3, 17, 12, 3, 'g')
// the sunburst
g.forEach((row, y) => {
  row.forEach((ch, x) => {
    if (ch !== 'K' || x < 3 || x > 21) return
    const d = dist(x, y, 12.5, 17.5)
    const a = angle(x, y, 12.5, 17.5)
    const across = (off: number) => (off * Math.PI * d) / 180
    if (d < 1.6) plot(g, x, y, 'G')
    else if (d < 2.6) plot(g, x, y, 'K')
    else if (d < 3.6) plot(g, x, y, 'g')
    else if (d <= 11.5 && across(offRay(a, 8)) < 0.6) plot(g, x, y, d < 8 ? 'G' : 'g')
    else if (d <= 7.5 && across(offRay(a, 8, 22.5)) < 0.55) plot(g, x, y, 'd')
  })
})
for (const [x, y] of [[12, 3], [21, 17], [12, 31], [3, 17]] as const) plot(g, x, y, 'G')

export const BACK: readonly string[] = rowsOf(g)
