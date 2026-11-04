import { sheets } from './sheets-store'

/** A tap on any space of the board: its paper, who owns it and what it charges now. */
export function openDeed(tile: number): void {
  const open = sheets.get()
  sheets.open({ kind: 'deed', tile, from: open?.kind === 'portfolio' ? open : undefined })
}
