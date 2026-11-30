// Where a square is drawn. White at the bottom unless the board is turned
// (this phone plays black, or the player turned it). The board's element is
// kept here so the theatre can put a moment over a square.

import type { Square } from '@shared/chess/types'

export interface Cell {
  col: number
  row: number
}

/** A square's column and row on screen, 0..7 from the top left. */
export const cellOf = (sq: Square, flip: boolean): Cell =>
  flip ? { col: 7 - (sq % 8), row: sq >> 3 } : { col: sq % 8, row: 7 - (sq >> 3) }

/** The square under a screen cell. */
export const squareAt = (col: number, row: number, flip: boolean): Square =>
  flip ? row * 8 + (7 - col) : (7 - row) * 8 + col

export const isLight = (sq: Square): boolean => ((sq >> 3) + (sq % 8)) % 2 === 1

const FILES = 'abcdefgh'
export const nameOf = (sq: Square): string => `${FILES[sq % 8] ?? ''}${String((sq >> 3) + 1)}`

let el: HTMLElement | null = null
let flipped = false

export const boardEl = {
  set(next: HTMLElement | null, flip: boolean): void {
    el = next
    flipped = flip
  },
  get: (): HTMLElement | null => el,
  /** A square's box on screen, in viewport px; null when no board is up. */
  rectOf(sq: Square): DOMRect | null {
    if (!el) return null
    const r = el.getBoundingClientRect()
    const size = r.width / 8
    const { col, row } = cellOf(sq, flipped)
    return new DOMRect(r.left + col * size, r.top + row * size, size, size)
  },
}
