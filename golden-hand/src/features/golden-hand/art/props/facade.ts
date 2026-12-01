// The club's facade at night in pixels (90 × 60): searchlights behind a
// stepped tower and two lower wings, gold pilasters and lit windows, a gold
// sunburst over the doors, a marquee of bulbs, and the doorway dark for words.

import { angle, dist, fill, grid, line, offRay, plot, rowsOf } from '../pixel'

const W = 90
const H = 60
const g = grid(W, H, 'K')
const box = (x0: number, y0: number, x1: number, y1: number, ch: string) => {
  fill(g, ch, (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1)
}
const mirrorX = (x: number) => W - 1 - x

// searchlight beams fanning up from behind the club
for (const a of [-52, -26, 0, 26, 52]) {
  const rad = ((a - 90) * Math.PI) / 180
  for (const off of [-1, 0, 1]) line(g, 44 + off, 59, Math.round(44 + off + 80 * Math.cos(rad)), Math.round(59 + 80 * Math.sin(rad)), 'k')
}
// the wings: stepped tops, raised lacquer, a deep gold edge, pilasters and lit windows
const wing = (x: number, y: number) => {
  const xx = x < W / 2 ? x : mirrorX(x)
  return xx >= 2 && xx <= 27 && y < H && y >= (xx <= 4 ? 30 : xx <= 8 ? 26 : 23)
}
fill(g, 'q', wing)
const edges: [number, number][] = []
g.forEach((row, y) => {
  row.forEach((_, x) => {
    if (wing(x, y) && (!wing(x, y - 1) || !wing(x - 1, y) || !wing(x + 1, y))) edges.push([x, y])
  })
})
for (const [x, y] of edges) plot(g, x, y, 'd')
for (const x of [6, 11, 16, 21, mirrorX(6), mirrorX(11), mirrorX(16), mirrorX(21)]) for (let y = 27; y < H; y++) plot(g, x, y, 'D')
for (const x of [8, 13, 18, 23, mirrorX(8), mirrorX(13), mirrorX(18), mirrorX(23)]) for (const y of [30, 38, 46]) box(x, y, x, y + 3, 'd')
// the tower, stepped back to a spire
const tower = [[25, 64, 17], [27, 62, 14], [31, 58, 10], [36, 53, 6], [40, 49, 3]] as const
for (const [x0, x1, y0] of tower) box(x0, y0, x1, H - 1, 'k')
for (const [x0, x1, y0] of tower) {
  for (let x = x0; x <= x1; x++) plot(g, x, y0, 'g')
  for (let y = y0; y <= y0 + 3; y++) {
    plot(g, x0, y, 'g')
    plot(g, x1, y, 'g')
  }
}
box(44, 0, 45, 2, 'g')
plot(g, 44, 0, 'G')
for (let y = 17; y < H; y++) {
  plot(g, 25, y, 'g')
  plot(g, 64, y, 'g')
}
for (const x of [29, 33, 56, 60]) for (let y = 18; y <= 31; y++) plot(g, x, y, 'g')
for (const x of [31, 58]) for (const y of [20, 26]) box(x, y, x, y + 2, 'G')
// the sunburst over the doors
g.forEach((row, y) => {
  row.forEach((_, x) => {
    const d = dist(x, y, 45, 35)
    const a = angle(x, y, 45, 35)
    if (y > 33 || d > 15.5) return
    if (d >= 14.5) plot(g, x, y, 'g')
    else if (d < 3.5) plot(g, x, y, 'G')
    else if (d < 14.5) plot(g, x, y, offRay(a, 18) < 3.2 ? 'g' : offRay(a, 18, 10) < 2.4 ? 'd' : 'K')
  })
})
// the marquee and its bulbs, the doorway, the lamps, the steps
box(28, 33, 61, 37, 'D')
for (let x = 28; x <= 61; x++) {
  plot(g, x, 33, 'g')
  plot(g, x, 37, 'g')
}
for (let x = 30; x <= 60; x += 2) plot(g, x, 35, 'G')
box(35, 38, 54, H - 1, 'K')
for (let y = 38; y < H; y++) {
  plot(g, 34, y, 'g')
  plot(g, 55, y, 'g')
  plot(g, 44, y, 'D')
  plot(g, 45, y, 'D')
}
for (let x = 34; x <= 55; x++) plot(g, x, 38, 'g')
for (const x of [31, 58]) box(x, 42, x, 44, 'G')
for (let x = 30; x <= 59; x++) plot(g, x, 57, 'd')
for (let x = 0; x < W; x++) plot(g, x, H - 1, 'd')

export const ENTRANCE: readonly string[] = rowsOf(g)
