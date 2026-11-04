import { HOTEL_LEVEL } from '@shared/data/board'
import { TILE_W } from '../geometry'
import { tileToWorld, type Point } from './spots'

// A street's buildings stand in a row on its band's edge: houses in fixed slots
// (a fifth level clears them), the hotel in the middle.

const SLOTS: readonly number[] = [13, 31, 49, 67]
const BAND_EDGE = 20

export function buildingSpots(tile: number, level: number): { key: string; at: Point }[] {
  if (level >= HOTEL_LEVEL) return [{ key: 'hotel', at: tileToWorld(tile, TILE_W / 2, BAND_EDGE) }]
  return SLOTS.slice(0, level).map((u, i) => ({ key: `h${String(i)}`, at: tileToWorld(tile, u, BAND_EDGE) }))
}
