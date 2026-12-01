// A charm's medallion in pixels (24 × 24): a dark gold edge, a two-pixel rim
// lit from the top left, a one-pixel enamel band that tells the rarity
// (brass, emerald, ruby with four ice studs), and a black field; the emblem's
// 16 × 16 sits in the middle. Built once per charm and kept.

import type { CharmId, Rarity } from '@shared/run/types'
import { CHARMS } from '@shared/run'
import { angle, dist, grid, plot, rowsOf, stamp } from '../pixel'
import { EMBLEMS } from './emblems'

const RIM: Readonly<Record<Rarity, { lit: string; base: string; deep: string; band: string }>> = {
  common: { lit: 'H', base: 'h', deep: 'b', band: 'D' },
  uncommon: { lit: 'G', base: 'g', deep: 'd', band: 'e' },
  rare: { lit: 'G', base: 'g', deep: 'd', band: 'r' },
}

const built = new Map<CharmId, readonly string[]>()

export function charmRows(id: CharmId): readonly string[] {
  const known = built.get(id)
  if (known) return known
  const rarity = CHARMS[id].rarity
  const m = RIM[rarity]
  const g = grid(24, 24)
  g.forEach((row, y) => {
    row.forEach((_, x) => {
      const d = dist(x, y, 12, 12)
      const a = angle(x, y, 12, 12)
      if (d >= 12) return
      if (d >= 11) plot(g, x, y, 'D')
      else if (d >= 9.2) plot(g, x, y, a > 280 || a < 20 ? m.lit : a > 100 && a < 200 ? m.deep : m.base)
      else if (d >= 8.3) plot(g, x, y, m.band)
      else plot(g, x, y, 'K')
    })
  })
  if (rarity === 'rare') for (const [x, y] of [[11, 3], [12, 3], [20, 11], [20, 12], [11, 20], [12, 20], [3, 11], [3, 12]] as const) plot(g, x, y, 'w')
  if (rarity !== 'common') for (const [x, y] of [[6, 5], [5, 6]] as const) plot(g, x, y, rarity === 'rare' ? 'R' : 'E')
  stamp(g, EMBLEMS[id], 4, 4)
  const rows = rowsOf(g)
  built.set(id, rows)
  return rows
}
