// How long each event's theatre takes, in ms at normal speed. The engine adds
// these up (`busyUntil`) so a clock never starts while phones are still
// watching; the director (src/features/salfa/fx) plays to the same numbers.
// Change a number here and both follow.

import type { SalfaEvent } from './protocol'

export const THEATRE = {
  hand: 2400,
  seen: 220,
  turn: 900,
  asked: 450,
  q: 1100,
  a: 1100,
  skip: 700,
  voteOpen: 1600,
  voted: 220,
  /** The drumroll before the first finger flies. */
  tallyBase: 1200,
  /** Each finger flying from a voter to the one they picked. */
  tallyEach: 650,
  tie: 2000,
  accused: 2000,
  unmask: 2800,
  guessOpen: 1300,
  guessed: 3000,
  points: 1800,
  void: 2000,
  over: 1500,
} as const

export function eventMs(e: SalfaEvent): number {
  if (e.k === 'tally') return THEATRE.tallyBase + e.votes.length * THEATRE.tallyEach
  return THEATRE[e.k]
}
