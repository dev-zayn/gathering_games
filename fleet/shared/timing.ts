// How long each event's theatre takes, in ms at normal speed. The engine adds
// these up (`busyUntil`) so the computer and the turn alert wait for what every
// phone is still watching; the director (src/features/fleet/fx) plays to the
// same numbers. Change a number here and both follow.

import type { FleetEvent } from './protocol'

export const THEATRE = {
  start: 900,
  ready: 500,
  battle: 1800,
  /** A missile's flight and its landing. */
  shot: 1150,
  /** Each cell after the first of a salvo, a blast or a raid. */
  more: 260,
  scan: 1500,
  /** A craft going down, on top of the strike that sank it. */
  sunk: 1700,
  turn: 750,
  over: 2800,
} as const

export function eventMs(e: FleetEvent): number {
  if (e.k !== 'attack') return THEATRE[e.k]
  const o = e.outcome
  if (o.attack.weapon === 'scan') return THEATRE.scan
  return THEATRE.shot + Math.max(0, o.strikes.length - 1) * THEATRE.more + o.sunk.length * THEATRE.sunk
}
