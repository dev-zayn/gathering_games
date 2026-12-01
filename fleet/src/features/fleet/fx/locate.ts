import type { GridId } from '../grid/Grid'

/** A cell's centre on screen, and its size; null when the grid is not on screen. */
export function cellPoint(grid: GridId, cell: number): { x: number; y: number; size: number } | null {
  const el = document.querySelector(`[data-grid="${grid}"] [data-cell="${String(cell)}"]`)
  if (!el) return null
  const r = el.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width }
}

/** Where a missile comes from: off the bottom of the screen for this side's, off the top for the enemy's. */
export const launchPoint = (fromBelow: boolean): { x: number; y: number } => ({
  x: window.innerWidth / 2,
  y: fromBelow ? window.innerHeight + 40 : -40,
})
