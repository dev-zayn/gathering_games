import type { DominoView, SeatView } from '@shared/protocol'

// What the screens say about a seat, and its chalk colour.

/** A seat's name (the engine names the computer's and the friends passing the phone). */
export const seatName = (s: SeatView | undefined): string => s?.name ?? ''

/** Several people take turns on this phone: the words name the seat, never «you». */
export const passed = (view: DominoView): boolean => view.options.onePhone && view.options.local > 0

/** A seat's chalk colour: its own, or its team's in a game of teams. */
export const toneOf = (view: DominoView, seat: number): number => view.seats[seat]?.team ?? seat

/** The seat whose hand this phone shows and plays: its own, or on one phone the owner's. */
export const homeSeat = (view: DominoView): number => view.you ?? view.mine[0] ?? 0

/** The other seats in the order they play after this phone's. */
export function othersOf(view: DominoView): number[] {
  const n = view.seats.length
  const me = homeSeat(view)
  return Array.from({ length: n - 1 }, (_, k) => (me + 1 + k) % n)
}

/** The Tailwind classes of each chalk colour (written out, so the build finds them). */
export const BORDER = ['border-coral', 'border-sky', 'border-ochre', 'border-mint'] as const
export const TEXT = ['text-coral-lit', 'text-sky-lit', 'text-ochre-lit', 'text-mint-lit'] as const
export const FACE = ['coral-face', 'sky-face', 'ochre-face', 'mint-face'] as const
export const BG = ['bg-coral', 'bg-sky', 'bg-ochre', 'bg-mint'] as const
