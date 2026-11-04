import type { Shown } from '@shared/shown'
import { JAIL } from '@shared/data/board'
import { CORNER, TILE_D, TILE_W, WORLD, tileRect } from '../geometry'

// Where things stand on a space: a tile's own coordinates and the jail's two parts.

export interface Point {
  x: number
  y: number
}

/** A point of a tile's upright art (u across, v down from the edge facing the middle), in the world. */
export function tileToWorld(tile: number, u: number, v: number): Point {
  const r = tileRect(tile)
  const w = r.corner ? CORNER : TILE_W
  const h = r.corner ? CORNER : TILE_D
  const dx = u - w / 2
  const dy = v - h / 2
  const a = (r.rot * Math.PI) / 180
  return { x: r.x + r.w / 2 + dx * Math.cos(a) - dy * Math.sin(a), y: r.y + r.h / 2 + dx * Math.sin(a) + dy * Math.cos(a) }
}

/** Tokens stand towards a space's outer edge, so its name stays readable above them. */
const STAND_V = 114
const CORNER_V = 92

/** Where a token stands on a space, alone or sharing it: a row, then two. */
export function standSpot(tile: number, slot = 0, of = 1): Point {
  const corner = tile % 10 === 0
  const u = (corner ? CORNER : TILE_W) / 2
  const v = corner ? CORNER_V : STAND_V
  if (of <= 1) return tileToWorld(tile, u, v)
  const perRow = of <= 3 ? of : Math.ceil(of / 2)
  const row = Math.floor(slot / perRow)
  const rows = Math.ceil(of / perRow)
  const here = row === rows - 1 ? of - perRow * row : perRow
  const gap = corner ? 34 : perRow === 2 ? 26 : 20
  return tileToWorld(tile, u + (slot % perRow - (here - 1) / 2) * gap, v + (row - (rows - 1) / 2) * (corner ? 40 : 26))
}

/** The cell's side in the jail corner: the rest of it is the visitors' strip. */
export const CELL = 98

const VISIT_SPOTS: readonly (readonly [number, number])[] = [
  [120, 88],
  [120, 124],
  [84, 122],
  [48, 122],
  [120, 54],
  [14, 122],
  [120, 20],
  [66, 122],
]

/** Where a player stands in the jail corner: in the cell, or round it on the strip. */
export function jailSpot(inCell: boolean, slot: number, of: number): Point {
  if (inCell) {
    const a = (slot / Math.max(1, of)) * Math.PI * 2 - Math.PI / 2
    const spread = of <= 1 ? 0 : of <= 3 ? 18 : 26
    return tileToWorld(JAIL, CELL / 2 + Math.cos(a) * spread, CELL / 2 + 6 + Math.sin(a) * spread)
  }
  const [u, v] = VISIT_SPOTS[slot % VISIT_SPOTS.length] ?? [120, 88]
  return tileToWorld(JAIL, u, v)
}

/** Everyone drawn on the board, in a stable order. */
export const seatedPlayers = (s: Shown): string[] => Object.keys(s.tokens).filter((id) => s.tokens[id] && !s.out[id])

/** Where a player stands right now among whoever shares their space. */
export function restSpot(s: Shown, who: string, tile = s.at[who] ?? 0, jailed = s.jail[who] === true): Point {
  const here = seatedPlayers(s).filter((id) => id !== who && (s.at[id] ?? 0) === tile && (tile !== JAIL || (s.jail[id] === true) === jailed))
  const all = [...here, who].sort()
  const slot = all.indexOf(who)
  if (tile === JAIL) return jailSpot(jailed, slot, all.length)
  return standSpot(tile, slot, all.length)
}

/** The space under a world point, or null past the ring. */
export function tileAt(x: number, y: number): number | null {
  if (x < 0 || y < 0 || x > WORLD || y > WORLD) return null
  const inner = (v: number) => v > CORNER && v < WORLD - CORNER
  if (inner(x) && inner(y)) return null
  const k = (v: number) => Math.min(8, Math.floor((v - CORNER) / TILE_W))
  if (y >= WORLD - CORNER) return x >= WORLD - CORNER ? 0 : x < CORNER ? 10 : 1 + k(WORLD - x)
  if (y < CORNER) return x < CORNER ? 20 : x >= WORLD - CORNER ? 30 : 21 + k(x)
  return x < CORNER ? 11 + k(WORLD - y) : 31 + k(y)
}
