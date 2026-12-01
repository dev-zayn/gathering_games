// The art is pixel art: every picture is a grid of characters, one per square
// pixel, each a palette colour by LEGEND ('.' is clear). Sprites are string maps
// in the `*.ts` data files; pictures put together in code (a card, a medallion)
// are drawn on a Grid with the helpers here, then turned into rows.

import { P } from './palette'

/** One character per palette colour. `s` `S` `z` are a court card's cloth (its suit's ink, lit and deep). */
export const LEGEND = {
  K: 'lacquer',
  k: 'lacquerLit',
  q: 'lacquerRaised',
  j: 'jet',
  D: 'goldDark',
  d: 'goldDeep',
  g: 'gold',
  G: 'goldLit',
  c: 'cream',
  C: 'creamDeep',
  i: 'ink',
  e: 'emerald',
  E: 'emeraldLit',
  f: 'emeraldDeep',
  a: 'emeraldPale',
  r: 'ruby',
  R: 'rubyLit',
  x: 'rubyDeep',
  h: 'champagne',
  H: 'champagneLit',
  b: 'champagneDeep',
  p: 'pearl',
  m: 'smoke',
  w: 'ice',
  W: 'iceDeep',
} as const satisfies Readonly<Record<string, keyof typeof P>>

export type Cloth = Readonly<{ suit: string; suitLit: string; suitDeep: string }>

/** A character's colour, or null for a clear pixel. */
export function colorOf(ch: string, cloth?: Cloth): string | null {
  if (ch === 's') return cloth?.suit ?? P.ink
  if (ch === 'S') return cloth?.suitLit ?? P.jet
  if (ch === 'z') return cloth?.suitDeep ?? P.lacquer
  const tone = (LEGEND as Readonly<Record<string, keyof typeof P>>)[ch]
  return tone ? P[tone] : null
}

/** A sprite's rows as one path per character: each row's runs of a character become rectangles. */
export function runs(rows: readonly string[]): Map<string, string> {
  const out = new Map<string, string>()
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row.charAt(x)
      let n = 1
      while (row.charAt(x + n) === ch) n++
      if (ch !== '.' && ch !== ' ') out.set(ch, `${out.get(ch) ?? ''}M${String(x)} ${String(y)}h${String(n)}v1h-${String(n)}z`)
      x += n
    }
  })
  return out
}

// ── A grid to draw on ─────────────────────────────────────────────────────────

export type Grid = string[][]

export const grid = (w: number, h: number, ch = '.'): Grid => Array.from({ length: h }, () => Array.from({ length: w }, () => ch))

export const rowsOf = (g: Grid): string[] => g.map((r) => r.join(''))

/** Sets one pixel (off the grid is ignored). */
export function plot(g: Grid, x: number, y: number, ch: string): void {
  const row = g[y]
  if (row && x >= 0 && x < row.length) row[x] = ch
}

export const at = (g: Grid, x: number, y: number): string => g[y]?.[x] ?? '.'

/**
 * Lays a sprite on the grid at (x, y): its clear pixels leave the grid as it is.
 * `turn` draws it a half turn round (a court figure's other half, a pip below the middle);
 * `swap` recolours characters on the way.
 */
export function stamp(g: Grid, rows: readonly string[], x: number, y: number, opts: { turn?: boolean; swap?: Readonly<Record<string, string>> } = {}): void {
  const h = rows.length
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const ch = row.charAt(c)
      if (ch === '.' || ch === ' ') continue
      const out = opts.swap?.[ch] ?? ch
      if (opts.turn) plot(g, x + row.length - 1 - c, y + h - 1 - r, out)
      else plot(g, x + c, y + r, out)
    }
  })
}

/** Fills the cells where `inside(x, y)` holds. */
export function fill(g: Grid, ch: string, inside: (x: number, y: number) => boolean): void {
  g.forEach((row, y) => {
    row.forEach((_, x) => {
      if (inside(x, y)) row[x] = ch
    })
  })
}

/** Changes `from` to `to` where `where(x, y)` holds (everywhere by default). */
export function recolour(g: Grid, from: string, to: string, where: (x: number, y: number) => boolean = () => true): void {
  g.forEach((row, y) => {
    row.forEach((ch, x) => {
      if (ch === from && where(x, y)) row[x] = to
    })
  })
}

/** A straight line of pixels (Bresenham). */
export function line(g: Grid, x0: number, y0: number, x1: number, y1: number, ch: string): void {
  const dx = Math.abs(x1 - x0)
  const dy = -Math.abs(y1 - y0)
  const sx = x0 < x1 ? 1 : -1
  const sy = y0 < y1 ? 1 : -1
  let err = dx + dy
  let x = x0
  let y = y0
  for (;;) {
    plot(g, x, y, ch)
    if (x === x1 && y === y1) return
    const e2 = 2 * err
    if (e2 >= dy) {
      err += dy
      x += sx
    }
    if (e2 <= dx) {
      err += dx
      y += sy
    }
  }
}

/** Distance from a pixel's centre to (cx, cy), for discs and rings. */
export const dist = (x: number, y: number, cx: number, cy: number): number => Math.hypot(x + 0.5 - cx, y + 0.5 - cy)

/** A pixel's angle about (cx, cy): 0 straight up, turning clockwise, in degrees. */
export function angle(x: number, y: number, cx: number, cy: number): number {
  const a = (Math.atan2(x + 0.5 - cx, -(y + 0.5 - cy)) * 180) / Math.PI
  return a < 0 ? a + 360 : a
}

/** How far an angle is from the nearest of `n` rays spaced evenly from `offset`. */
export function offRay(a: number, n: number, offset = 0): number {
  const step = 360 / n
  const m = (((a - offset) % step) + step) % step
  return Math.min(m, step - m)
}
