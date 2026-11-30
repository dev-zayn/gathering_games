// How long each event's theatre takes, in ms at normal speed. The engine adds
// these up (`busyUntil`) so the clocks and the computer wait for what every
// phone is still watching; the director (src/features/chess/fx) plays to the
// same numbers. Change a number here and both follow.

import type { ChessEvent } from './protocol'

export const THEATRE = {
  start: 1400,
  move: 360,
  capture: 460,
  castle: 620,
  promotion: 900,
  /** Added to a move that gives check: the king's square flares and «كش!» is said. */
  check: 650,
  offer: 900,
  offerOff: 600,
  undo: 520,
  over: 2600,
} as const

export function eventMs(e: ChessEvent): number {
  if (e.k !== 'move') return THEATRE[e.k]
  let ms = e.castle ? THEATRE.castle : e.promotion ? THEATRE.promotion : e.captured ? THEATRE.capture : THEATRE.move
  // A mate is played by the `over` that follows it.
  if (e.check && !e.mate) ms += THEATRE.check
  return ms
}
