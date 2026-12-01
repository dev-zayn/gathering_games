// A fleet on the grid: the cells of a craft, a layout from untrusted JSON (every
// refusal), every craft placeable wherever it fits, and random layouts.

import { describe, expect, test } from 'bun:test'
import {
  ALL_CELLS,
  ERRORS,
  SIZE,
  UNIT_IDS,
  UNIT_LENGTH,
  cellsOf,
  cellsOfLayout,
  checkLayout,
  colOf,
  fits,
  parseLayout,
  randomLayout,
  rowOf,
  slotsOf,
} from '../shared/fleet'
import type { Cell, Dir, Layout, Placement, UnitId } from '../shared/fleet'
import { FLEET, at, cells, seeded } from './fleet-helpers'

const refusal = (raw: unknown): string => {
  const r = parseLayout(raw)
  if (!('error' in r)) throw new Error('allowed')
  return r.error
}

/** FLEET with one craft changed. */
const withOne = (unit: UnitId, change: Partial<Placement> | Record<string, unknown>): unknown[] =>
  FLEET.map((p) => (p.unit === unit ? { ...p, ...change } : p))

describe('a craft on the grid', () => {
  test('its cells run right (h) or down (v) from its first cell', () => {
    expect(cellsOf({ unit: 'battleship', cell: at('B2'), dir: 'h' })).toEqual(cells('B2', 'B3', 'B4', 'B5', 'B6'))
    expect(cellsOf({ unit: 'tank', cell: at('H9'), dir: 'v' })).toEqual(cells('H9', 'I9'))
    expect(cellsOf({ unit: 'fighter', cell: at('A7'), dir: 'h' })).toEqual(cells('A7', 'A8', 'A9'))
  })

  test('one running off the grid keeps only its cells on it, and does not fit', () => {
    const p: Placement = { unit: 'battleship', cell: at('A7'), dir: 'h' }
    expect(cellsOf(p)).toEqual(cells('A7', 'A8', 'A9'))
    expect(fits(p)).toBe(false)
    expect(cellsOf({ unit: 'tank', cell: 81, dir: 'h' })).toEqual([])
  })

  test('a fleet maps each occupied cell to its craft: 17 cells', () => {
    const map = cellsOfLayout(FLEET)
    expect(map.size).toBe(17)
    expect(map.get(at('D1'))).toBe('attackPlane')
    expect(map.get(at('I9'))).toBe('tank')
    expect(map.has(at('B1'))).toBe(false)
  })

  test('every spot of each length, wholly on the grid', () => {
    for (let length = 2; length <= 5; length++) {
      const slots = slotsOf(length)
      expect(slots).toHaveLength(2 * SIZE * (SIZE - length + 1))
      for (const s of slots) {
        expect(s.cells).toEqual(cellsOf({ unit: 'battleship', cell: s.cell, dir: s.dir }).slice(0, length))
        expect(s.cells).toHaveLength(length)
      }
    }
  })
})

describe('parseLayout', () => {
  test('a valid fleet comes back biggest first, with only its fields', () => {
    const raw = [...FLEET].reverse().map((p) => ({ ...p, extra: 1 }))
    expect(parseLayout(raw)).toEqual(FLEET)
    expect(checkLayout(FLEET)).toEqual(FLEET)
  })

  test('crafts may touch', () => {
    const touching: Layout = [
      { unit: 'battleship', cell: at('A1'), dir: 'h' },
      { unit: 'attackPlane', cell: at('B1'), dir: 'h' },
      { unit: 'spyPlane', cell: at('C1'), dir: 'h' },
      { unit: 'fighter', cell: at('D1'), dir: 'h' },
      { unit: 'tank', cell: at('E1'), dir: 'h' },
    ]
    expect(parseLayout(touching)).toEqual(touching)
  })

  test('not a list of crafts', () => {
    for (const raw of [null, undefined, 'fleet', 5, {}, { 0: FLEET[0] }]) expect(refusal(raw)).toBe(ERRORS.layout)
    expect(refusal(Array.from({ length: 11 }, () => FLEET[0]))).toBe(ERRORS.layout)
    expect(refusal([...FLEET.slice(1), null])).toBe(ERRORS.layout)
    expect(refusal([...FLEET.slice(1), 'battleship'])).toBe(ERRORS.layout)
  })

  test('an unknown craft', () => {
    expect(refusal(withOne('tank', { unit: 'submarine' }))).toBe(ERRORS.layout)
  })

  test('a way that is not h or v', () => {
    for (const dir of ['d', 'H', undefined, 1]) expect(refusal(withOne('tank', { dir }))).toBe(ERRORS.layout)
  })

  test('a cell that is not a whole number', () => {
    for (const cell of [1.5, '3', null, Number.NaN, undefined]) expect(refusal(withOne('tank', { cell }))).toBe(ERRORS.layout)
  })

  test('a cell off the grid', () => {
    expect(refusal(withOne('tank', { cell: -1 }))).toBe(ERRORS.offGrid)
    expect(refusal(withOne('tank', { cell: 81 }))).toBe(ERRORS.offGrid)
  })

  test('a craft running off the grid, along a row or down a column', () => {
    expect(refusal(withOne('tank', { cell: at('G9'), dir: 'h' }))).toBe(ERRORS.offGrid)
    expect(refusal(withOne('battleship', { cell: at('A6'), dir: 'h' }))).toBe(ERRORS.offGrid)
    expect(refusal(withOne('attackPlane', { cell: at('G1'), dir: 'v' }))).toBe(ERRORS.offGrid)
  })

  test('a craft twice', () => {
    expect(refusal([...FLEET, FLEET[4]])).toBe(ERRORS.twice)
    expect(refusal([...FLEET.slice(0, 4), FLEET[0]])).toBe(ERRORS.twice)
  })

  test('a craft missing', () => {
    expect(refusal([])).toBe(ERRORS.fleet)
    for (const unit of UNIT_IDS) expect(refusal(FLEET.filter((p) => p.unit !== unit))).toBe(ERRORS.fleet)
  })

  test('two crafts on one cell', () => {
    expect(refusal(withOne('tank', { cell: at('A4'), dir: 'v' }))).toBe(ERRORS.overlap)
    expect(refusal(withOne('fighter', { cell: at('C2'), dir: 'h' }))).toBe(ERRORS.overlap)
  })

  test('never touches its input', () => {
    const raw = structuredClone([...FLEET].reverse())
    const copy = structuredClone(raw)
    const out = parseLayout(raw)
    expect(raw).toEqual(copy)
    expect(out).not.toBe(raw)
  })
})

/** The other four crafts on the first spots free of `taken`. */
function around(unit: UnitId, p: Placement): Layout {
  const taken = new Set<Cell>(cellsOf(p))
  const out: Layout = [p]
  for (const other of UNIT_IDS.filter((u) => u !== unit)) {
    const slot = slotsOf(UNIT_LENGTH[other]).find((s) => s.cells.every((c) => !taken.has(c)))
    if (!slot) throw new Error('no room')
    for (const c of slot.cells) taken.add(c)
    out.push({ unit: other, cell: slot.cell, dir: slot.dir })
  }
  return out
}

describe('every craft placeable everywhere legal', () => {
  test.each([...UNIT_IDS])('%s', (unit) => {
    const length = UNIT_LENGTH[unit]
    for (const cell of ALL_CELLS) {
      for (const dir of ['h', 'v'] as Dir[]) {
        const p: Placement = { unit, cell, dir }
        const room = dir === 'h' ? SIZE - colOf(cell) : SIZE - rowOf(cell)
        expect(fits(p)).toBe(room >= length)
        const r = parseLayout(around(unit, p))
        if (room >= length) expect('error' in r).toBe(false)
        else expect(r).toEqual({ error: ERRORS.offGrid })
      }
    }
  })
})

describe('randomLayout', () => {
  test('always valid, over 2000 seeds', () => {
    for (let seed = 1; seed <= 2000; seed++) {
      const layout = randomLayout(seeded(seed))
      expect(parseLayout(layout)).toEqual(layout)
    }
  })

  test('the same rand, the same fleet', () => {
    expect(randomLayout(seeded(42))).toEqual(randomLayout(seeded(42)))
  })

  test('any spot can come out: every spot of the battleship over 2000 seeds, both ways for all', () => {
    const spots = new Set<string>()
    const ways = new Set<string>()
    for (let seed = 1; seed <= 2000; seed++) {
      for (const p of randomLayout(seeded(seed))) {
        if (p.unit === 'battleship') spots.add(`${String(p.cell)}${p.dir}`)
        ways.add(`${p.unit}${p.dir}`)
      }
    }
    expect(spots.size).toBe(slotsOf(5).length)
    expect(ways.size).toBe(10)
  })
})
