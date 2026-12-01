import { cn } from '@/lib/utils'
import { UNIT_LENGTH, type UnitId } from '@shared/fleet/types'
import { ATTACK_PLANE } from './attackPlane'
import { BATTLESHIP } from './battleship'
import { FIGHTER } from './fighter'
import type { Craft } from './parts'
import { Scorch } from './Scorch'
import { Solid } from './Solid'
import { SPY_PLANE } from './spyPlane'
import { TANK } from './tank'
import { TONES, type UnitTone } from './tones'

const CRAFTS: Readonly<Record<UnitId, Craft>> = {
  battleship: BATTLESHIP,
  attackPlane: ATTACK_PLANE,
  spyPlane: SPY_PLANE,
  fighter: FIGHTER,
  tank: TANK,
}

/** A craft from above, lying along its row of cells with its bow to the right: the
 *  viewBox is `length × 100` by 100, one cell per 100 units, so it lies exactly over
 *  its cells (turn the box a quarter for a craft down a column). */
export function UnitArt({ unit, tone = 'friend', className }: { unit: UnitId; tone?: UnitTone; className?: string }) {
  const craft = CRAFTS[unit]
  return (
    <svg viewBox={`0 0 ${String(UNIT_LENGTH[unit] * 100)} 100`} aria-hidden className={cn('art', className)}>
      <Solid parts={craft.parts} tone={TONES[tone]} shadow={craft.shadow} />
      {tone === 'wreck' && <Scorch spots={craft.scorch} />}
    </svg>
  )
}
