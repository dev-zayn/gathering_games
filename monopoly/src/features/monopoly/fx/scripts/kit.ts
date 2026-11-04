import { stage } from '../../stage/controls'
import { isStill } from '../lib/still'

// Small things every script reaches for.

/** The camera jolts, unless the player asked for less movement. */
export function jolt(hard = false): void {
  if (!isStill()) stage.shake(hard)
}

/** Back to the whole board: a decision is done, the turn's action is over. Not awaited: a camera never holds up the table. */
export function cameraHome(ms = 520): void {
  void stage.overview(ms)
}
