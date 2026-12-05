// How long each event's theatre takes, in ms at normal speed. The engine adds these
// up (`busyUntil`) so the computer, the clock and the turn alert wait for what every
// phone is still showing; the director (src/features/domino/fx) plays to the same
// numbers. Change a number here and both follow.

import type { DominoEvent } from './protocol'

export const THEATRE = {
  start: 900,
  /** The tiles shuffled and dealt, a hand at a time. */
  deal: 1700,
  turn: 320,
  /** A tile flown from its hand onto the table and set down. */
  play: 620,
  /** A double set down crosswise: a heavier clack. */
  double: 140,
  /** A tile slid out of the boneyard into a hand. */
  draw: 420,
  /** A knock on the table. */
  pass: 900,
  /** Every hand turned up, the pips counted, the score chalked. */
  round: 3600,
  over: 2800,
} as const

export function eventMs(e: DominoEvent): number {
  if (e.k === 'play') return THEATRE.play + (e.tile[0] === e.tile[1] ? THEATRE.double : 0)
  return THEATRE[e.k]
}
