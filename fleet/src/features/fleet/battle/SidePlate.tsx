import { LEVEL_NAMES } from '@shared/fleet'
import { UNIT_IDS } from '@shared/fleet/types'
import type { SideView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { OfficerArt } from '../art/officers'
import { Emblem } from '../art/props'
import { UnitArt } from '../art/units'

interface Props {
  side: SideView
  /** Its turn now. */
  live: boolean
  mine: boolean
  className?: string
}

/** A commander's plate: the face (an officer for the computer), the name, and its five crafts, sunk ones charred. */
export function SidePlate({ side, live, mine, className }: Props) {
  const name = side.bot ? LEVEL_NAMES[side.bot] : side.name
  return (
    <div className={cn('flex items-center gap-2 rounded-card border-2 wood-face px-2 py-1 shadow-slab', live ? (mine ? 'border-turquoise' : 'border-crimson') : 'border-lapis', className)}>
      <span className="grid size-9 shrink-0 place-items-center">
        {side.bot ? <OfficerArt level={side.bot} className="size-9" /> : <Emblem className="size-8" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 truncate text-14 font-bold text-ink">
          {mine ? 'أنت' : name}
          {!side.connected && <span className="text-11 font-semibold text-crimson-lit">غير متصل</span>}
        </p>
        <ul className="mt-0.5 flex items-center gap-1" aria-label="القطع">
          {UNIT_IDS.map((u) => (
            <li key={u} className="h-3.5">
              <UnitArt unit={u} tone={side.sunk.includes(u) ? 'wreck' : mine ? 'friend' : 'foe'} className={cn('h-full w-auto', side.sunk.includes(u) && 'opacity-50')} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
