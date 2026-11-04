import type { Point } from './places'

/** Where a pair lands around a point. */
export const landing = (at: Point, spread: number): readonly [Point, Point] => [
  { x: at.x - spread, y: at.y - 4 },
  { x: at.x + spread, y: at.y + 8 },
]
