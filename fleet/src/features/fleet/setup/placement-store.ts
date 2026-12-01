import { useSyncExternalStore } from 'react'
import { cellsOf, cellsOfLayout, fits, randomLayout } from '@shared/fleet'
import type { Cell, Dir, Layout, Placement, UnitId } from '@shared/fleet/types'
import { randomInt } from '@shared/random'

// The fleet this phone is laying out, before it says ready: the crafts where the
// player has put them (a random layout to start from), and the one picked up.

export interface Placing {
  layout: Layout
  selected: UnitId | null
}

let state: Placing = { layout: randomLayout(randomInt), selected: null }
const listeners = new Set<() => void>()

function put(next: Placing) {
  state = next
  listeners.forEach((l) => {
    l()
  })
}

/** A craft placed this way fits the grid and leaves every other craft's cells alone. */
function fitsWith(layout: Layout, p: Placement): boolean {
  if (!fits(p)) return false
  const taken = cellsOfLayout(layout.filter((q) => q.unit !== p.unit))
  return cellsOf(p).every((c) => !taken.has(c))
}

const replace = (layout: Layout, p: Placement): Layout => layout.map((q) => (q.unit === p.unit ? p : q))

export const placing = {
  get: (): Placing => state,
  /** A fresh random fleet. */
  shuffle(): void {
    put({ layout: randomLayout(randomInt), selected: null })
  },
  select(unit: UnitId | null): void {
    put({ ...state, selected: state.selected === unit ? null : unit })
  },
  /** The picked-up craft set down from `cell`, its way kept if it fits, else turned. False: no room. */
  moveTo(cell: Cell): boolean {
    const unit = state.selected
    const now = state.layout.find((p) => p.unit === unit)
    if (!unit || !now) return false
    for (const dir of [now.dir, now.dir === 'h' ? 'v' : 'h'] as Dir[]) {
      const p: Placement = { unit, cell, dir }
      if (fitsWith(state.layout, p)) {
        put({ layout: replace(state.layout, p), selected: unit })
        return true
      }
    }
    return false
  },
  /** The picked-up craft turned about its first cell (or pulled back to fit). False: no room. */
  rotate(): boolean {
    const now = state.layout.find((p) => p.unit === state.selected)
    if (!now) return false
    const dir: Dir = now.dir === 'h' ? 'v' : 'h'
    const row = Math.floor(now.cell / 9)
    const col = now.cell % 9
    // Try the same first cell, then pulled back along the new way until it fits.
    for (let back = 0; back < 5; back++) {
      const r = dir === 'v' ? row - back : row
      const c = dir === 'h' ? col - back : col
      if (r < 0 || c < 0) break
      const p: Placement = { unit: now.unit, cell: r * 9 + c, dir }
      if (fitsWith(state.layout, p)) {
        put({ ...state, layout: replace(state.layout, p) })
        return true
      }
    }
    return false
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export const usePlacing = (): Placing => useSyncExternalStore(placing.subscribe, placing.get)
