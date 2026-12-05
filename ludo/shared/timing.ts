// How long each event's theatre takes, in ms at normal speed. The engine adds these
// up (`busyUntil`) so the computer, the clock and the turn alert wait for what every
// phone is still showing; the director (src/features/ludo/fx) plays to the same
// numbers. Change a number here and both follow.

import { HOME, LAST_TRACK } from './ludo'
import type { LudoEvent } from './protocol'

export const THEATRE = {
  start: 1400,
  /** The die thrown, tumbling, landing. */
  roll: 900,
  /** A move's lift and set-down, beside its hops. */
  move: 240,
  /** One hop, a square on. */
  hop: 165,
  /** Out of the yard onto the start square. */
  enter: 520,
  /** Each captured pawn flown back to its yard. */
  capture: 850,
  /** A pawn arriving home. */
  home: 700,
  pass: 950,
  turn: 380,
  done: 1900,
  out: 900,
  over: 2800,
} as const

/** The squares a move hops (out of the yard is one step of its own). */
export function hopsOf(from: number, to: number): number {
  return from < 0 ? 0 : Math.max(0, to - from)
}

export function eventMs(e: LudoEvent): number {
  if (e.k !== 'move') return THEATRE[e.k]
  const m = e.move
  let ms = THEATRE.move + (m.from < 0 ? THEATRE.enter : hopsOf(m.from, m.to) * THEATRE.hop)
  ms += m.captured.length > 0 ? THEATRE.capture + (m.captured.length - 1) * 200 : 0
  if (m.to >= HOME) ms += THEATRE.home
  else if (m.from <= LAST_TRACK && m.to > LAST_TRACK) ms += 120
  return ms
}
