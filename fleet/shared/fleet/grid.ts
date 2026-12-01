// The 9 × 9 grid: a cell is row × 9 + column (A1 = 0, I9 = 80). Rows, columns,
// names («B3», «برافو 3») and the cells around a cell.

import { RADIO_WORDS } from './data'
import { CELLS, SIZE } from './types'
import type { Cell } from './types'

/** The rows' letters, A to I. */
export const ROW_LETTERS = 'ABCDEFGHI'

/** Every cell, A1 to I9. */
export const ALL_CELLS: readonly Cell[] = Array.from({ length: CELLS }, (_, i) => i)

/** The cell's row, 0 (A) to 8 (I). */
export const rowOf = (cell: Cell): number => Math.floor(cell / SIZE)

/** The cell's column, 0 (column 1) to 8 (column 9). */
export const colOf = (cell: Cell): number => cell % SIZE

/** Whether a row or a column index (0–8) is on the grid. */
export const onLine = (i: number): boolean => Number.isInteger(i) && i >= 0 && i < SIZE

/** Whether a value is a cell of the grid: a whole number 0–80. */
export const isCell = (v: unknown): v is Cell => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < CELLS

/** The cell at (row, column), or null off the grid. */
export const cellAt = (row: number, col: number): Cell | null => (onLine(row) && onLine(col) ? row * SIZE + col : null)

/** The cell (row + dr, column + dc) from `cell`, or null off the grid. */
export const stepFrom = (cell: Cell, dr: number, dc: number): Cell | null => cellAt(rowOf(cell) + dr, colOf(cell) + dc)

/** The cell's name: the row's letter and the column's digit, 'B3'. */
export const cellName = (cell: Cell): string => `${ROW_LETTERS[rowOf(cell)] ?? '?'}${String(colOf(cell) + 1)}`

/** A cell from its name ('B3', 'b3', ' B3 '), or null. */
export function parseCellName(name: string): Cell | null {
  const m = /^([A-Ia-i])([1-9])$/.exec(name.trim())
  if (!m?.[1] || !m[2]) return null
  return cellAt(ROW_LETTERS.indexOf(m[1].toUpperCase()), Number(m[2]) - 1)
}

/** The row's radio word, «برافو» for B (row 1). */
export const radioWord = (row: number): string => RADIO_WORDS[row] ?? ''

/** The cell as an announcement says it: «برافو 3» for B3. */
export const radioName = (cell: Cell): string => `${radioWord(rowOf(cell))} ${String(colOf(cell) + 1)}`

const ORTHOGONAL: readonly (readonly [number, number])[] = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
]

/** The cells beside `cell` on the grid (up, right, down, left), two to four of them. */
export function neighbours(cell: Cell): Cell[] {
  const out: Cell[] = []
  for (const [dr, dc] of ORTHOGONAL) {
    const c = stepFrom(cell, dr, dc)
    if (c !== null) out.push(c)
  }
  return out
}

/** The cells of the square around `cell` (radius 1: the 3 × 3), on the grid, row by row. */
export function squareAround(cell: Cell): Cell[] {
  const out: Cell[] = []
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const c = stepFrom(cell, dr, dc)
      if (c !== null) out.push(c)
    }
  }
  return out
}
