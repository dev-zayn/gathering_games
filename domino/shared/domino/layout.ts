// Where each tile of the chain lies on the table, in units of half a tile (a tile is 2 × 1).
// The first tile sits at the middle; the right arm runs east, turns down at the edge and
// snakes back and forth below; the left arm is the same turned half round (west, then up).
// A tile's place depends only on the tiles before it on its own arm, so nothing already
// laid ever moves: the camera follows instead. Doubles lie crosswise in a run, and every
// joint keeps matching numbers face to face.

import { isDouble } from './rules'
import type { Chain, End, Tile } from './types'

/** A run stays within ±LIMIT across the table; a corner stands one unit past it. */
export const LIMIT = 5
/** Rows of one arm, this far apart. */
export const ROW = 2

export interface Spot {
  /** The tile's centre. */
  x: number
  y: number
  /** Stood up (2 tall), or lying (2 wide). */
  vertical: boolean
  /** The number on the top half (stood) or the left half (lying), then the other. */
  a: number
  b: number
}

const lying = (x: number, y: number, a: number, b: number): Spot => ({ x, y, vertical: false, a, b })
const standing = (x: number, y: number, a: number, b: number): Spot => ({ x, y, vertical: true, a, b })

/** The first tile: a double crosswise, any other lying along the table. */
export function firstSpot(t: Tile): Spot {
  return isDouble(t) ? standing(0, 0, t[0], t[1]) : lying(0, 0, t[0], t[1])
}

/** The right arm's tiles from the middle out, in the right arm's own frame. */
function rightArm(first: Tile, arm: readonly Tile[]): Spot[] {
  const out: Spot[] = []
  let x = isDouble(first) ? 0.5 : 1
  let y = 0
  let dir = 1
  /** The column of the corner just stood, the next tile lies under it. */
  let corner: number | null = null
  for (const [inner, outer] of arm) {
    if (corner !== null) {
      out.push(lying(corner + dir * 0.5, y, dir === 1 ? inner : outer, dir === 1 ? outer : inner))
      x = corner + dir * 1.5
      corner = null
      continue
    }
    const double = inner === outer
    const len = double ? 1 : 2
    if (dir * (x + dir * len) <= LIMIT) {
      if (double) out.push(standing(x + dir * 0.5, y, inner, outer))
      else out.push(lying(x + dir, y, dir === 1 ? inner : outer, dir === 1 ? outer : inner))
      x += dir * len
      continue
    }
    // Past the edge: this tile stands on end at the run's end, going down, and the arm turns back.
    const col = x + dir * 0.5
    out.push(standing(col, y + 0.5, inner, outer))
    corner = col
    y += ROW
    dir = -dir
  }
  return out
}

/** The same spots turned half round: the left arm's frame. */
const halfTurn = (s: Spot): Spot => ({ x: -s.x, y: -s.y, vertical: s.vertical, a: s.b, b: s.a })

/** The spots of one arm from the middle out. */
export function armSpots(first: Tile, arm: readonly Tile[], end: End): Spot[] {
  const spots = rightArm(first, arm)
  return end === 'right' ? spots : spots.map(halfTurn)
}

/** Every tile of the chain, the first then the left arm then the right, each arm from the middle out. */
export function chainSpots(c: Chain): Spot[] {
  if (!c.first) return []
  return [firstSpot(c.first), ...armSpots(c.first, c.left, 'left'), ...armSpots(c.first, c.right, 'right')]
}

/** Where a tile laid on an end would lie (already turned to match). */
export function nextSpot(c: Chain, laid: Tile, end: End): Spot {
  if (!c.first) return firstSpot(laid)
  const arm = end === 'left' ? c.left : c.right
  const spots = armSpots(c.first, [...arm, laid], end)
  const last = spots.at(-1)
  return last ?? firstSpot(laid)
}

export interface Box {
  minX: number
  minY: number
  maxX: number
  maxY: number
}

/** The box round some spots (a tile is 2 × 1, or 1 × 2 stood). */
export function boxOf(spots: readonly Spot[]): Box | null {
  if (spots.length === 0) return null
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const s of spots) {
    const hw = s.vertical ? 0.5 : 1
    const hh = s.vertical ? 1 : 0.5
    minX = Math.min(minX, s.x - hw)
    maxX = Math.max(maxX, s.x + hw)
    minY = Math.min(minY, s.y - hh)
    maxY = Math.max(maxY, s.y + hh)
  }
  return { minX, minY, maxX, maxY }
}

/** Whether two spots cover any of the same table (a sliver of touching edge is not). */
export function overlap(p: Spot, q: Spot): boolean {
  const e = 1e-6
  const pw = p.vertical ? 0.5 : 1
  const ph = p.vertical ? 1 : 0.5
  const qw = q.vertical ? 0.5 : 1
  const qh = q.vertical ? 1 : 0.5
  return Math.abs(p.x - q.x) < pw + qw - e && Math.abs(p.y - q.y) < ph + qh - e
}
