import type { OwnedCharm } from '@shared/run/types'
import { CHARMS } from '@shared/run'
import { cn } from '@/lib/utils'
import { CharmArt } from '../art/charms'
import { usePulse } from '../fx/pulse-store'
import { mult } from '../lib/format'
import { sheets } from '../sheets/sheets-store'
import { FloatWord } from './FloatWord'

const GROWS = new Set(['fireplace', 'orchid', 'eagle'])

/** A charm on the string: tap for what it does, to sell it or move it. It speaks when it scores. */
export function CharmSlot({ charm, asleep }: { charm: OwnedCharm; asleep: boolean }) {
  const pulse = usePulse({ charm: charm.uid })
  const info = CHARMS[charm.id]
  const grow = charm.id === 'eagle' ? `×${mult(1.5 + charm.grow)}` : `+${mult(charm.grow)}`
  return (
    <button
      type="button"
      aria-label={info.name}
      onClick={() => {
        sheets.open({ kind: 'charm', uid: charm.uid })
      }}
      className="relative flex aspect-square min-w-0 flex-1 cursor-pointer items-center justify-center rounded-control"
    >
      <CharmArt id={charm.id} className={cn('size-full max-w-16', asleep && 'opacity-35 grayscale')} />
      {asleep && <span className="absolute top-0 end-0 font-decree text-16 text-glaze">z</span>}
      {GROWS.has(charm.id) && charm.grow > 0 && (
        <span dir="ltr" className="absolute -bottom-1 rounded-full bg-lapis-deep/90 px-1.5 font-num text-11 font-bold leading-tight text-jade">{grow}</span>
      )}
      {pulse && <FloatWord key={pulse.n} pulse={pulse} />}
    </button>
  )
}
