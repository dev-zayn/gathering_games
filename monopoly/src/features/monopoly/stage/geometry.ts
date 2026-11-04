// Where everything is on the board. The world is a 1000 × 1000 square, x to
// the right, y down, seen from above. انطلق is the bottom-right corner and the
// walk is clockwise: along the bottom to the left, up the left side, along the
// top to the right, down the right side. A space's band faces the middle.

export const WORLD = 1000
export const CORNER = 140
export const TILE_W = (WORLD - 2 * CORNER) / 9 // 80
export const TILE_D = CORNER

export type Side = 'bottom' | 'left' | 'top' | 'right'

export interface TileRect {
  x: number
  y: number
  w: number
  h: number
  /** Degrees the tile's upright art is turned so its top faces the middle. */
  rot: number
  side: Side
  corner: boolean
}

export function sideOf(i: number): Side {
  if (i < 10) return 'bottom'
  if (i < 20) return 'left'
  if (i < 30) return 'top'
  return 'right'
}

export function tileRect(i: number): TileRect {
  const corner = i % 10 === 0
  const side = sideOf(i)
  const k = i % 10 // 0 = this side's first corner
  if (corner) {
    const s = CORNER
    if (i === 0) return { x: WORLD - s, y: WORLD - s, w: s, h: s, rot: 0, side, corner }
    if (i === 10) return { x: 0, y: WORLD - s, w: s, h: s, rot: 90, side, corner }
    if (i === 20) return { x: 0, y: 0, w: s, h: s, rot: 180, side, corner }
    return { x: WORLD - s, y: 0, w: s, h: s, rot: 270, side, corner }
  }
  const off = CORNER + (k - 1) * TILE_W
  switch (side) {
    case 'bottom':
      return { x: WORLD - off - TILE_W, y: WORLD - TILE_D, w: TILE_W, h: TILE_D, rot: 0, side, corner }
    case 'left':
      return { x: 0, y: WORLD - off - TILE_W, w: TILE_D, h: TILE_W, rot: 90, side, corner }
    case 'top':
      return { x: off, y: 0, w: TILE_W, h: TILE_D, rot: 180, side, corner }
    case 'right':
      return { x: WORLD - TILE_D, y: off, w: TILE_D, h: TILE_W, rot: 270, side, corner }
  }
}

export const tileCenter = (i: number): { x: number; y: number } => {
  const r = tileRect(i)
  return { x: r.x + r.w / 2, y: r.y + r.h / 2 }
}

/** The camera's turn for a space's side, so that side reads upright at the bottom of the screen. */
export const sideRot = (i: number): number => {
  switch (sideOf(i)) {
    case 'bottom':
      return 0
    case 'left':
      return -90
    case 'top':
      return -180
    case 'right':
      return -270
  }
}

/** Where a token stands on a space when `slot` of `of` tokens share it. */
export function standAt(i: number, slot: number, of: number): { x: number; y: number } {
  const c = tileCenter(i)
  if (of <= 1) return c
  const angle = (slot / of) * Math.PI * 2 - Math.PI / 2
  const spread = of <= 2 ? 16 : of <= 4 ? 22 : 28
  return { x: c.x + Math.cos(angle) * spread, y: c.y + Math.sin(angle) * spread }
}

/** The spaces walked, in order, from `from` for `steps` (signed), `to` last. */
export function walk(from: number, steps: number): number[] {
  const out: number[] = []
  const dir = steps < 0 ? -1 : 1
  for (let n = 1; n <= Math.abs(steps); n++) out.push((from + dir * n + 400) % 40)
  return out
}
