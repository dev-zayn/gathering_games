// The grid: cells by row and column, their names and radio words, the cells
// around a cell.

import { describe, expect, test } from 'bun:test'
import {
  ALL_CELLS,
  CELLS,
  RADIO_WORDS,
  cellAt,
  cellName,
  colOf,
  isCell,
  neighbours,
  parseCellName,
  radioName,
  radioWord,
  rowOf,
  squareAround,
  stepFrom,
} from '../shared/fleet'
import { at } from './fleet-helpers'

describe('cells', () => {
  test('a cell is row × 9 + column: A1 0, A9 8, B1 9, I9 80', () => {
    expect([cellAt(0, 0), cellAt(0, 8), cellAt(1, 0), cellAt(8, 8)]).toEqual([0, 8, 9, 80])
    expect(ALL_CELLS).toHaveLength(CELLS)
    for (const c of ALL_CELLS) {
      expect(cellAt(rowOf(c), colOf(c))).toBe(c)
      expect(isCell(c)).toBe(true)
    }
  })

  test('off the grid: null', () => {
    for (const [r, c] of [[-1, 0], [0, -1], [9, 0], [0, 9], [0.5, 1], [Number.NaN, 0]] as const) {
      expect(cellAt(r, c)).toBeNull()
    }
    expect(stepFrom(at('A1'), -1, 0)).toBeNull()
    expect(stepFrom(at('A9'), 0, 1)).toBeNull()
    expect(stepFrom(at('E5'), 1, -1)).toBe(at('F4'))
  })

  test('isCell takes whole numbers 0–80 only', () => {
    for (const v of [-1, 81, 1.5, '3', null, undefined, Number.NaN, []]) expect(isCell(v)).toBe(false)
  })
})

describe('names', () => {
  test('every cell by its letter and digit, and back', () => {
    expect([cellName(0), cellName(8), cellName(9), cellName(80), cellName(at('B3'))]).toEqual(['A1', 'A9', 'B1', 'I9', 'B3'])
    for (const c of ALL_CELLS) expect(parseCellName(cellName(c))).toBe(c)
  })

  test('a name is read loosely (case, spaces), never wrongly', () => {
    expect(parseCellName('b3')).toBe(11)
    expect(parseCellName(' C7 ')).toBe(24)
    for (const bad of ['', 'J1', 'A0', 'A10', 'AA', '3B', 'B', 'ب3']) expect(parseCellName(bad)).toBeNull()
  })

  test('the radio words, A to I; «برافو 3» is B3', () => {
    expect(RADIO_WORDS).toEqual(['ألفا', 'برافو', 'تشارلي', 'دلتا', 'إيكو', 'فوكستروت', 'غولف', 'هوتيل', 'إنديا'])
    expect(radioName(at('B3'))).toBe('برافو 3')
    expect(radioName(at('I9'))).toBe('إنديا 9')
    expect(radioWord(4)).toBe('إيكو')
    expect(radioWord(9)).toBe('')
  })
})

describe('around a cell', () => {
  test('neighbours: up, right, down, left, on the grid', () => {
    expect(neighbours(at('E5'))).toEqual([at('D5'), at('E6'), at('F5'), at('E4')])
    expect(neighbours(at('A1'))).toEqual([at('A2'), at('B1')])
    expect(neighbours(at('I9'))).toEqual([at('H9'), at('I8')])
    expect(neighbours(at('A5'))).toHaveLength(3)
    for (const c of ALL_CELLS) {
      for (const n of neighbours(c)) expect(Math.abs(rowOf(n) - rowOf(c)) + Math.abs(colOf(n) - colOf(c))).toBe(1)
    }
  })

  test('the 3 × 3: nine in the middle, six on an edge, four in a corner', () => {
    expect(squareAround(at('E5'))).toEqual([at('D4'), at('D5'), at('D6'), at('E4'), at('E5'), at('E6'), at('F4'), at('F5'), at('F6')])
    expect(squareAround(at('A5'))).toHaveLength(6)
    expect(squareAround(at('I1'))).toEqual([at('H1'), at('H2'), at('I1'), at('I2')])
  })
})
