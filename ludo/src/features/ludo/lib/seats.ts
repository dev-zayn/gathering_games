import { COLOUR_NAMES, turnsFor, type Colour } from '@shared/ludo'
import type { LudoView, SeatView } from '@shared/protocol'

// What the screens say about a seat, and how this phone turns the board.

/** A seat's name: its player's, or its colour's (the computer, a friend passing the phone). */
export const seatName = (s: SeatView | undefined): string => (s ? s.name || COLOUR_NAMES[s.colour] : '')

/** Quarter turns that put this phone's colour at the bottom left (a watcher: the first seat's). */
export function turnsOf(view: LudoView): number {
  const own = view.you ?? view.mine[0] ?? 0
  return turnsFor(view.seats[own]?.colour ?? 0)
}

/** Several people take turns on this phone: the words name the colour, never «you». */
export const passed = (view: LudoView): boolean => view.options.colour !== null && view.options.local > 0

/** The Tailwind classes of each colour (written out, so the build finds them). */
export const BORDER: Readonly<Record<Colour, string>> = { 0: 'border-red', 1: 'border-green', 2: 'border-yellow', 3: 'border-blue' }
export const TEXT: Readonly<Record<Colour, string>> = { 0: 'text-red-lit', 1: 'text-green-lit', 2: 'text-yellow-lit', 3: 'text-blue-lit' }
export const FACE: Readonly<Record<Colour, string>> = { 0: 'red-face', 1: 'green-face', 2: 'yellow-face', 3: 'blue-face' }
export const RING: Readonly<Record<Colour, string>> = { 0: 'ring-red', 1: 'ring-green', 2: 'ring-yellow', 3: 'ring-blue' }
/** Words on a key in a colour's face: dark on yellow, cream with a shadow on the rest. */
export const ON_FACE: Readonly<Record<Colour, string>> = {
  0: 'text-paper-lit [text-shadow:0_2px_0_rgb(0_0_0/0.45)]',
  1: 'text-paper-lit [text-shadow:0_2px_0_rgb(0_0_0/0.45)]',
  2: 'text-paper-ink',
  3: 'text-paper-lit [text-shadow:0_2px_0_rgb(0_0_0/0.45)]',
}
