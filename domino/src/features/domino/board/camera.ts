import { armSpots, boxOf, firstSpot, type Chain, type Spot } from '@shared/domino'

// The board's geometry for the screen: each tile's key and place, and the camera that
// keeps them all in view. Pure, so the board only draws.

/** Pixels per half-tile in the board's own world, before the camera scales it. */
export const UNIT = 40

/** The camera never comes closer than this many units across and down: the first tiles are not huge. */
const MIN_W = 9
const MIN_H = 7
const MARGIN = 0.7

export interface Placed {
  /** Stable for the tile's life: the middle, then each arm's place from the middle. */
  key: string
  spot: Spot
  /** An open end of the chain. */
  end: boolean
}

export function spotsOf(c: Chain): Placed[] {
  if (!c.first) return []
  const left = armSpots(c.first, c.left, 'left')
  const right = armSpots(c.first, c.right, 'right')
  return [
    { key: 'F', spot: firstSpot(c.first), end: left.length === 0 || right.length === 0 },
    ...left.map((spot, i) => ({ key: `L${String(i)}`, spot, end: i === left.length - 1 })),
    ...right.map((spot, i) => ({ key: `R${String(i)}`, spot, end: i === right.length - 1 })),
  ]
}

/** Where the world sits and how big, so every spot shows with a margin. */
export function cameraOf(spots: readonly Spot[], width: number, height: number): { x: number; y: number; k: number } {
  const box = boxOf(spots) ?? { minX: -1, minY: -0.5, maxX: 1, maxY: 0.5 }
  const cx = (box.minX + box.maxX) / 2
  const cy = (box.minY + box.maxY) / 2
  const w = Math.max(MIN_W, box.maxX - box.minX + MARGIN * 2)
  const h = Math.max(MIN_H, box.maxY - box.minY + MARGIN * 2)
  const k = width > 0 && height > 0 ? Math.min(width / (w * UNIT), height / (h * UNIT), 1.15) : 1
  return { x: width / 2 - cx * UNIT * k, y: height / 2 - cy * UNIT * k, k }
}

/** A spot's box in the world's pixels. */
export function boxPx(s: Spot): { left: number; top: number; width: number; height: number } {
  const hw = s.vertical ? 0.5 : 1
  const hh = s.vertical ? 1 : 0.5
  return { left: (s.x - hw) * UNIT, top: (s.y - hh) * UNIT, width: hw * 2 * UNIT, height: hh * 2 * UNIT }
}
