import { SPECIAL_NAMES } from '@shared/fleet'
import type { Special } from '@shared/fleet/types'
import type { FleetView, SideIx } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { WeaponIcon } from '../art/weapons'
import { usesOf } from '../lib/fleet'
import { aimStore, useAim } from './aim-store'

const SPECIALS: readonly Special[] = ['salvo', 'raid', 'blast', 'scan']

/**
 * The advanced game's weapons: the plain shot, then the four specials with their uses
 * left; one special a turn, and none whose craft is sunk.
 */
export function WeaponBar({ view, you, open }: { view: FleetView; you: SideIx; open: boolean }) {
  const aim = useAim()
  const keys: { w: 'shot' | Special; name: string; left: number }[] = [
    { w: 'shot', name: 'طلقة', left: Infinity },
    ...SPECIALS.map((w) => ({ w, name: SPECIAL_NAMES[w], left: usesOf(view, you, w) })),
  ]
  return (
    <div className="grid grid-cols-5 gap-1.5">
      {keys.map(({ w, name, left }) => {
        const off = !open || left <= 0 || (w !== 'shot' && view.specialUsed)
        const on = aim.weapon === w
        return (
          <button
            key={w}
            type="button"
            disabled={off}
            aria-pressed={on}
            aria-label={name}
            onClick={() => {
              aimStore.weapon(w)
            }}
            className={cn(
              'relative flex h-12 cursor-pointer flex-col items-center justify-center rounded-control border-2 wood-face shadow-key disabled:cursor-default disabled:opacity-35',
              on ? 'border-gold bg-gold-soft' : 'border-lapis',
            )}
          >
            <WeaponIcon weapon={w} className="size-7" />
            <span className="max-w-full truncate px-0.5 text-9 leading-tight font-semibold text-ink-soft">{name}</span>
            {Number.isFinite(left) && (
              <span className="absolute -top-1.5 -end-1 grid size-4.5 place-items-center rounded-full bg-gold font-num text-10 font-bold text-gold-ink">{left}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
