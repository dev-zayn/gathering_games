// A card's face as pixels (25 × 35): cream stock in a gold double frame left
// open at the two index corners, the index top right and again a half turn
// round at the bottom left, then pips, the ace's sunburst or a court figure, and
// the finish. Built once per card and kept.

import type { Finish, Rank, Suit } from '@shared/run/types'
import { angle, dist, fill, grid, plot, rowsOf, stamp, type Grid } from '../pixel'
import { JACK, KING, QUEEN } from './courts'
import { BIG, INK, PIPS, RANK_GLYPHS } from './glyphs'

export const W = 25
export const H = 35

const corner = (x: number, y: number): boolean => (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
const edge = (x: number, y: number): boolean => x === 0 || x === W - 1 || y === 0 || y === H - 1
/** The two index corners, with a pixel's margin. */
const notch = (x: number, y: number): boolean => (x >= 17 && y <= 15) || (x <= 7 && y >= 19)
const content = (x: number, y: number): boolean => x >= 2 && x <= W - 3 && y >= 2 && y <= H - 3

/** Stamps a sprite at (x, y) and again a half turn round, mirrored through the card's middle. */
function both(g: Grid, rows: readonly string[], x: number, y: number, swap?: Readonly<Record<string, string>>): void {
  const w = rows[0]?.length ?? 0
  stamp(g, rows, x, y, { swap })
  stamp(g, rows, W - x - w, H - y - rows.length, { swap, turn: true })
}

function frame(g: Grid, finish: Finish | null): void {
  const golden = finish === 'golden'
  fill(g, golden ? 'G' : finish === 'gloss' ? 'a' : 'c', (x, y) => !corner(x, y))
  fill(g, golden ? 'D' : 'd', (x, y) => edge(x, y) && !corner(x, y))
  const ink = golden ? 'd' : 'g'
  for (let x = 1; x <= 15; x++) plot(g, x, 1, ink)
  for (let y = 1; y <= 18; y++) plot(g, 1, y, ink)
  for (let x = 9; x <= 23; x++) plot(g, x, 33, ink)
  for (let y = 16; y <= 33; y++) plot(g, 23, y, ink)
  // the deco steps: hooks where the line stops for the index, a stepped fill in the free corners
  for (const [x, y] of [[15, 2], [22, 16], [9, 32], [2, 18], [2, 2], [3, 2], [2, 3], [22, 32], [21, 32], [22, 31]] as const) plot(g, x, y, ink)
}

function index(g: Grid, rank: Rank, suit: Suit): void {
  const swap = { '#': INK[suit].ink }
  const glyph = RANK_GLYPHS[rank]
  both(g, glyph, W - 2 - (glyph[0]?.length ?? 5), 2, swap)
  both(g, PIPS[suit], 18, 10, swap)
}

/** Pip slots (top-left corners): a left, centre and right column, five rows. */
const SLOT = {
  L5: [4, 3], C5: [10, 3], L11: [4, 9], C11: [10, 9], L17: [4, 15], C17: [10, 15],
  R17: [16, 15], C23: [10, 21], R23: [16, 21], C29: [10, 27], R29: [16, 27],
} as const
type Slot = keyof typeof SLOT

const EIGHT: readonly Slot[] = ['L5', 'C5', 'L11', 'C11', 'C23', 'R23', 'C29', 'R29']
/** Dice patterns along the free diagonal (the index holds the other two corners). */
const LAYOUT: Readonly<Partial<Record<Rank, readonly Slot[]>>> = {
  2: ['L5', 'R29'],
  3: ['L5', 'C17', 'R29'],
  4: ['L5', 'C5', 'C29', 'R29'],
  5: ['L5', 'C5', 'C17', 'C29', 'R29'],
  6: ['L5', 'C5', 'L11', 'R23', 'C29', 'R29'],
  7: ['L5', 'C5', 'L11', 'C17', 'R23', 'C29', 'R29'],
  8: EIGHT,
  9: [...EIGHT, 'C17'],
  10: [...EIGHT, 'L17', 'R17'],
}

function pips(g: Grid, rank: Rank, suit: Suit): void {
  const swap = { '#': INK[suit].ink }
  for (const slot of LAYOUT[rank] ?? []) {
    const [x, y] = SLOT[slot]
    stamp(g, PIPS[suit], x, y, { swap, turn: y > 17 })
  }
}

/** The ace's rays: [angle (0 up, clockwise), from, to, colour]. None toward the index corners. */
const RAYS: readonly (readonly [number, number, number, string])[] = [
  [0, 7, 14.5, 'g'], [180, 7, 14.5, 'g'], [90, 7, 10.5, 'g'], [270, 7, 10.5, 'g'], [315, 7, 12, 'g'], [135, 7, 12, 'g'],
  [337.5, 7, 10, 'd'], [292.5, 7, 9.4, 'd'], [157.5, 7, 10, 'd'], [112.5, 7, 9.4, 'd'],
]

/** The ace: one big mark in a gold ring, a sunburst of gold rays round it, kept clear of the index. */
function ace(g: Grid, suit: Suit): void {
  const cx = 12.5
  const cy = 17.5
  const ok = (x: number, y: number) => content(x, y) && !(x >= 16 && y <= 16) && !(x <= 8 && y >= 18)
  for (const [a, r0, r1, ch] of RAYS) {
    const rad = ((a - 90) * Math.PI) / 180
    for (let r = r0; r <= r1; r += 0.25) {
      const x = Math.floor(cx + r * Math.cos(rad))
      const y = Math.floor(cy + r * Math.sin(rad))
      if (ok(x, y)) plot(g, x, y, r < 9 && ch === 'g' ? 'G' : ch)
    }
  }
  g.forEach((row, y) => {
    row.forEach((_, x) => {
      const d = dist(x, y, cx, cy)
      if (d < 5.5) plot(g, x, y, 'c')
      else if (d < 6.6) plot(g, x, y, angle(x, y, cx, cy) > 250 || angle(x, y, cx, cy) < 15 ? 'G' : 'g')
    })
  })
  const { ink, lit } = INK[suit]
  stamp(g, BIG[suit], 8, 13, { swap: { '#': ink, R: lit } })
}

const FIGURE = { 11: JACK, 12: QUEEN, 13: KING } as const

function court(g: Grid, rank: 11 | 12 | 13): void {
  fill(g, 'C', (x, y) => content(x, y) && !notch(x, y))
  for (let y = 2; y <= 16; y++) plot(g, 16, y, 'g')
  for (let x = 16; x <= 22; x++) plot(g, x, 16, 'g')
  for (let y = 18; y <= 32; y++) plot(g, 8, y, 'g')
  for (let x = 2; x <= 8; x++) plot(g, x, 18, 'g')
  both(g, FIGURE[rank], 2, 2)
  for (let x = 2; x <= 22; x++) plot(g, x, 17, 'g')
  plot(g, 12, 17, 'G')
}

function finishGround(g: Grid, finish: Finish | null): void {
  const stock = (x: number, y: number, ch: string) => g[y]?.[x] === ch
  if (finish === 'engraved') fill(g, 'G', (x, y) => stock(x, y, 'c') && (Math.abs(x - 12) + Math.abs(y - 17)) % 4 === 0)
  if (finish === 'golden') fill(g, 'g', (x, y) => stock(x, y, 'G') && x > 1 && y > 1 && (x % 6 === 4 || y % 6 === 4))
  if (finish === 'gloss') fill(g, 'p', (x, y) => stock(x, y, 'a') && [16, 18, 40].includes(x + y))
}

const BADGES: Readonly<Record<Finish, readonly string[]>> = {
  gloss: ['.fff.', 'fEEef', 'fEeef', 'feeef', '.fff.'],
  engraved: ['.DDD.', 'DGgdD', 'DgdgD', 'DdgGD', '.DDD.'],
  golden: ['.DDD.', 'DGGgD', 'DGggD', 'DgggD', '.DDD.'],
}

/** The house rule's token: a ruby disc with a pale cross, laid over the dimmed card. */
export const TOKEN: readonly string[] = ['.KKKKK.', 'KprrrpK', 'KrprprK', 'KrrprrK', 'KrprprK', 'KprrrpK', '.KKKKK.']
export const TOKEN_AT = [16, 22] as const

const built = new Map<string, readonly string[]>()

/** The card's rows (built once per rank, suit and finish). */
export function faceRows(rank: Rank, suit: Suit, finish: Finish | null): readonly string[] {
  const key = `${String(rank)}${suit}${finish ?? ''}`
  const known = built.get(key)
  if (known) return known
  const g = grid(W, H)
  frame(g, finish)
  finishGround(g, finish)
  if (rank === 11 || rank === 12 || rank === 13) court(g, rank)
  else if (rank === 14) ace(g, suit)
  else pips(g, rank, suit)
  index(g, rank, suit)
  if (finish) stamp(g, BADGES[finish], 17, 17)
  const rows = rowsOf(g)
  built.set(key, rows)
  return rows
}
