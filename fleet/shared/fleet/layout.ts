// A fleet on the grid: the cells each craft lies on, every spot a craft could
// take, a layout checked from untrusted JSON, and a random one.

import { ERRORS } from './data'
import { colOf, isCell, rowOf } from './grid'
import { SIZE, UNIT_IDS, UNIT_LENGTH } from './types'
import type { Cell, Dir, Layout, Placement, UnitId } from './types'

/** Randomness from outside: a whole number in [0, n). */
export type Rand = (n: number) => number

/** One of `list` by `rand`. Callers guarantee a non-empty list. */
export function pickWith<T>(rand: Rand, list: readonly T[]): T {
  const item = list[Math.min(list.length - 1, Math.max(0, Math.floor(rand(list.length))))]
  if (item === undefined) throw new Error('pickWith() on an empty list')
  return item
}

/** A spot a craft of some length can lie on: its first cell, its way, its cells in order. */
export interface Slot {
  cell: Cell
  dir: Dir
  cells: readonly Cell[]
}

/** The cells from `cell` along `dir` for `length` cells, stopping at the grid's edge. */
function run(cell: Cell, dir: Dir, length: number): Cell[] {
  const room = dir === 'h' ? SIZE - colOf(cell) : SIZE - rowOf(cell)
  const step = dir === 'h' ? 1 : SIZE
  return Array.from({ length: Math.max(0, Math.min(length, room)) }, (_, i) => cell + i * step)
}

const slotCache = new Map<number, readonly Slot[]>()

/**
 * Every spot wholly on the grid for a craft of `length` cells: along the rows first,
 * then down the columns, each from A1 on. Computed once per length.
 */
export function slotsOf(length: number): readonly Slot[] {
  const cached = slotCache.get(length)
  if (cached) return cached
  const out: Slot[] = []
  for (const dir of ['h', 'v'] as const) {
    for (let cell = 0; cell < SIZE * SIZE; cell++) {
      const cells = run(cell, dir, length)
      if (cells.length === length) out.push({ cell, dir, cells })
    }
  }
  slotCache.set(length, out)
  return out
}

/** A craft's cells from its first cell on (only those on the grid, if it runs off). */
export const cellsOf = (p: Placement): Cell[] => (isCell(p.cell) ? run(p.cell, p.dir, UNIT_LENGTH[p.unit]) : [])

/** Whether a craft lies wholly on the grid. */
export const fits = (p: Placement): boolean => cellsOf(p).length === UNIT_LENGTH[p.unit]

/** Which craft lies on each occupied cell of a fleet. */
export function cellsOfLayout(layout: readonly Placement[]): Map<Cell, UnitId> {
  const map = new Map<Cell, UnitId>()
  for (const p of layout) for (const c of cellsOf(p)) map.set(c, p.unit)
  return map
}

const isUnit = (v: unknown): v is UnitId => typeof v === 'string' && (UNIT_IDS as readonly string[]).includes(v)
const isDir = (v: unknown): v is Dir => v === 'h' || v === 'v'

/**
 * A fleet from untrusted JSON: each of the five crafts once, lying `h` or `v` from a
 * whole-number cell, wholly on the grid, none on another (they may touch). The crafts
 * come back biggest first, with nothing but their three fields; or the Arabic reason.
 */
export function parseLayout(raw: unknown): Layout | { error: string } {
  if (!Array.isArray(raw) || raw.length > UNIT_IDS.length * 2) return { error: ERRORS.layout }
  const byUnit = new Map<UnitId, Placement>()
  let twice = false
  for (const item of raw as unknown[]) {
    if (typeof item !== 'object' || item === null) return { error: ERRORS.layout }
    const { unit, cell, dir } = item as Record<string, unknown>
    if (!isUnit(unit) || !isDir(dir) || typeof cell !== 'number' || !Number.isInteger(cell)) return { error: ERRORS.layout }
    if (byUnit.has(unit)) twice = true
    byUnit.set(unit, { unit, cell, dir })
  }
  if (twice) return { error: ERRORS.twice }
  const layout: Layout = []
  for (const id of UNIT_IDS) {
    const p = byUnit.get(id)
    if (!p) return { error: ERRORS.fleet }
    layout.push(p)
  }
  if (!layout.every(fits)) return { error: ERRORS.offGrid }
  const taken = new Set<Cell>()
  for (const p of layout) {
    for (const c of cellsOf(p)) {
      if (taken.has(c)) return { error: ERRORS.overlap }
      taken.add(c)
    }
  }
  return layout
}

/** RULES.md's name for the same check. */
export const checkLayout = parseLayout

/**
 * A valid fleet at random: each craft, biggest first, on one of the spots still free,
 * picked uniformly by `rand` (so every valid layout can come out).
 */
export function randomLayout(rand: Rand): Layout {
  for (;;) {
    const taken = new Set<Cell>()
    const layout: Layout = []
    for (const unit of UNIT_IDS) {
      const free = slotsOf(UNIT_LENGTH[unit]).filter((s) => s.cells.every((c) => !taken.has(c)))
      if (free.length === 0) break
      const slot = pickWith(rand, free)
      for (const c of slot.cells) taken.add(c)
      layout.push({ unit, cell: slot.cell, dir: slot.dir })
    }
    if (layout.length === UNIT_IDS.length) return layout
  }
}
