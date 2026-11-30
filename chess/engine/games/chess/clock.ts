// The clocks. A side's clock counts from when every screen has shown the move
// before it (`busyUntil`), not from when the host's phone heard it: a player
// never pays for the slide they are still watching. Neither clock runs until
// both sides have made a first move, as on any online board.

import { hasMatingMaterial, parseFen } from '../../../shared/chess'
import type { Side } from '../../../shared/chess/types'
import { CLOCKS } from '../../../shared/protocol'
import { end, fenOf, other, turnOf, type ChessState } from './rules'

export function newClock(s: ChessState): ChessState['clock'] {
  const c = CLOCKS[s.options.clock]
  return c.base > 0 ? { w: c.base * 60_000, b: c.base * 60_000, since: null } : null
}

/** ms left on `side`'s clock at `now`. */
export function leftAt(s: ChessState, side: Side, now: number): number {
  const c = s.clock
  if (!c) return Infinity
  const running = c.since !== null && turnOf(s) === side && s.phase === 'play'
  return running ? c[side] - Math.max(0, now - (c.since ?? now)) : c[side]
}

/** When the side to move runs out (host epoch ms), if a clock is counting. */
export function flagAt(s: ChessState): number | null {
  const c = s.clock
  if (c?.since == null || s.phase !== 'play') return null
  return c.since + c[turnOf(s)]
}

/**
 * The mover's clock stops: what the move took comes off, the increment goes on.
 * False when the flag had already fallen: the move came too late.
 */
export function stopFor(s: ChessState, mover: Side, now: number): boolean {
  const c = s.clock
  if (!c) return true
  if (c.since !== null) {
    c[mover] -= Math.max(0, now - c.since)
    if (c[mover] <= 0) {
      c[mover] = 0
      return false
    }
    c[mover] += CLOCKS[s.options.clock].inc * 1000
  }
  c.since = null
  return true
}

/** The side to move's clock starts once the screens have shown what came before, from the second move on. */
export function startFor(s: ChessState, now: number): void {
  const c = s.clock
  if (!c || s.phase !== 'play') return
  c.since = s.moves.length >= 2 ? Math.max(now, s.busyUntil) : null
}

/** The flag fell: the side to move loses, unless the other has nothing left to mate with. */
export function flagFall(s: ChessState, now: number): void {
  const loser = turnOf(s)
  if (s.clock) {
    s.clock[loser] = 0
    s.clock.since = null
  }
  const winner = other(loser)
  if (hasMatingMaterial(parseFen(fenOf(s)), winner)) end(s, winner, 'time', now)
  else end(s, null, 'timeMaterial', now)
}
