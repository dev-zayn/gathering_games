import { GROUPS, type Deed } from '@shared/data/board'

/** The band across a deed's head: its colour group's; stations in ink, the grid and the water in their own glaze. */
export function deedSkin(deed: Deed): { color: string; ink: string; group: string } {
  if (deed.kind === 'street') {
    const g = GROUPS[deed.group]
    return { color: g.color, ink: g.ink, group: g.name }
  }
  if (deed.kind === 'station') return { color: '#2a1c10', ink: '#ffd978', group: 'المحطات' }
  return deed.art === 'water' ? { color: '#2bb3b1', ink: '#04282a', group: 'الدوائر' } : { color: '#e3b23c', ink: '#2a1c10', group: 'الدوائر' }
}

/** A serial made from the space on the board: never the same on two deeds. */
export function deedSerial(tile: number): string {
  return `${String(1921 + tile)}/${String(tile).padStart(2, '0')}`
}
