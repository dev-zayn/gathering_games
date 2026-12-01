import { patternOf, raidDirOf, colOf, rowOf } from '@shared/fleet'
import { SIZE, UNIT_IDS, type Attack, type Cell, type Dir, type Knowledge, type UnitId, type Weapon } from '@shared/fleet/types'
import type { FleetView, SideIx } from '@shared/protocol'

// What the battle screens ask of a view.

export const otherSide = (s: SideIx): SideIx => (s === 0 ? 1 : 0)

/** A side's crafts still afloat. */
export const afloat = (sunk: readonly UnitId[]): UnitId[] => UNIT_IDS.filter((u) => !sunk.includes(u))

/** The attack the aim makes, or null while it is not a whole one. */
export function attackOf(weapon: Weapon, at: Cell | null, dir: Dir | null): Attack | null {
  if (at === null) return null
  if (weapon === 'raid') return dir ? { weapon, cell: at, dir } : null
  return { weapon, cell: at }
}

/** A raid's way from a cell: none off the edge, and a corner's pick when given. */
export function raidWay(cell: Cell, wanted: Dir | null): Dir | null {
  const auto = raidDirOf(cell)
  if (!auto) return null
  const r = rowOf(cell)
  const c = colOf(cell)
  const corner = (r === 0 || r === SIZE - 1) && (c === 0 || c === SIZE - 1)
  return corner && wanted ? wanted : auto
}

/** The cells the aim covers, for its preview. */
export const aimCells = (a: Attack | null): Cell[] => (a ? patternOf(a) : [])

/** Whether the aim's attack is worth sending: a fresh cell for a shot, a salvo or a blast's corner. */
export function aimReady(a: Attack | null, k: Knowledge): boolean {
  if (!a) return false
  if (a.weapon === 'shot' || a.weapon === 'salvo') return k.cells[a.cell] === 'unknown'
  return true
}

/** Uses left of a special, for this side, or Infinity for the scan; 0 when its craft is sunk. */
export function usesOf(view: FleetView, side: SideIx, w: Exclude<Weapon, 'shot'>): number {
  const sv = view.sides[side]
  if (w === 'scan') return afloat(sv.sunk).length > 0 ? Infinity : 0
  const unit: UnitId = w === 'salvo' ? 'battleship' : w === 'raid' ? 'attackPlane' : 'tank'
  return sv.sunk.includes(unit) ? 0 : sv.uses[w]
}
