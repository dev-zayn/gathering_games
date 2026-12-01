// What an attacker knows of the other's grid (RULES.md, "What each side knows"),
// and what it learns from each outcome. Never mutated: `learn` makes a new one.

import { CELLS } from './types'
import type { Cell, Knowledge, Known, Outcome } from './types'

/** Nothing known yet: every cell unknown, no scan, nothing sunk. */
export function emptyKnowledge(): Knowledge {
  return { cells: Array.from<Known>({ length: CELLS }).fill('unknown'), found: [], sunk: [] }
}

/**
 * What `k` becomes after `outcome`: each struck cell a miss or a hit; a sunk craft's
 * cells sunk, and the craft in `sunk`; a scan that found something keeps its unknown
 * cells as a `found` area, a clear one makes its unknown cells misses. A found area is
 * dropped once one of its cells is hit or none of them is unknown any more (and keeps
 * only its cells still unknown).
 */
export function learn(k: Knowledge, outcome: Outcome): Knowledge {
  const cells = [...k.cells]
  for (const s of outcome.strikes) cells[s.cell] = s.hit ? 'hit' : 'miss'
  const sunk = [...k.sunk]
  for (const ship of outcome.sunk) {
    for (const c of ship.cells) cells[c] = 'sunk'
    if (!sunk.includes(ship.unit)) sunk.push(ship.unit)
  }
  const areas: Cell[][] = k.found.map((area) => [...area])
  if (outcome.scan) {
    const unknown = outcome.scan.cells.filter((c) => cells[c] === 'unknown')
    if (outcome.scan.found) areas.push(unknown)
    else for (const c of unknown) cells[c] = 'miss'
  }
  const found: Cell[][] = []
  for (const area of areas) {
    if (area.some((c) => cells[c] === 'hit' || cells[c] === 'sunk')) continue
    const left = area.filter((c) => cells[c] === 'unknown')
    if (left.length > 0) found.push(left)
  }
  return { cells, found, sunk }
}

/** Whether a cell is still worth striking: nothing is known of it. */
export const isUnknown = (k: Knowledge, cell: Cell): boolean => k.cells[cell] === 'unknown'
