import type { RunEvent } from '@shared/run/types'
import type { Run } from '../run'
import { blownScript, dealScript, discardScript, drawScript } from './hand'
import { buyScript, growScript, itemScript, rerollScript, sellScript, skipScript } from './kit'
import { clearedScript, lostScript, wonScript } from './moments'
import { playScript } from './play'

type Script = (r: Run) => Promise<void>

const SCRIPTS: Record<RunEvent['k'], Script> = {
  deal: dealScript,
  draw: drawScript,
  play: playScript,
  discard: discardScript,
  blown: blownScript,
  cleared: clearedScript,
  lost: lostScript,
  won: wonScript,
  skip: skipScript,
  buy: buyScript,
  sell: sellScript,
  use: itemScript,
  reroll: rerollScript,
  grow: growScript,
}

/** The script that plays an event. */
export const scriptFor = (e: RunEvent): Script => SCRIPTS[e.k]
