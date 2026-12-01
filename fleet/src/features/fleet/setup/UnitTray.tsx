import { UNIT_NAMES } from '@shared/fleet'
import { UNIT_IDS, UNIT_LENGTH } from '@shared/fleet/types'
import { cn } from '@/lib/utils'
import { UnitArt } from '../art/units'
import { placing, usePlacing } from './placement-store'

/** The five crafts by name and length: a tap picks one up to move or turn. */
export function UnitTray({ locked }: { locked: boolean }) {
  const { selected } = usePlacing()
  return (
    <ul className="grid grid-cols-5 gap-1.5">
      {UNIT_IDS.map((u) => (
        <li key={u}>
          <button
            type="button"
            disabled={locked}
            aria-pressed={selected === u}
            onClick={() => {
              placing.select(u)
            }}
            className={cn(
              'flex h-16 w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-control border-2 px-0.5 wood-face shadow-key disabled:cursor-default',
              selected === u ? 'border-gold' : 'border-lapis',
            )}
          >
            <span className="flex h-6 w-full items-center justify-center">
              <UnitArt unit={u} tone="friend" className="h-full max-w-full" />
            </span>
            <span className="max-w-full truncate text-10 leading-tight font-semibold text-ink-soft">{UNIT_NAMES[u]}</span>
            <span className="font-num text-9 font-bold text-ink-faint">{`${String(UNIT_LENGTH[u])} خانات`}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
