import type { OwnedSeal } from '@shared/run/types'
import { SEALS } from '@shared/run'
import { cn } from '@/lib/utils'
import { SealArt } from '../art/seals'
import { usePulse } from '../fx/pulse-store'
import { mult } from '../lib/format'
import { sheets } from '../sheets/sheets-store'
import { FloatWord } from './FloatWord'

const GROWS = new Set(['bricks', 'palm', 'gilgamesh'])

/** A seal on the string: tap for what it does, to sell it or move it. It speaks when it scores. */
export function SealSlot({ seal, asleep }: { seal: OwnedSeal; asleep: boolean }) {
  const pulse = usePulse({ seal: seal.uid })
  const info = SEALS[seal.id]
  const grow = seal.id === 'gilgamesh' ? `×${mult(1.5 + seal.grow)}` : `+${mult(seal.grow)}`
  return (
    <button
      type="button"
      aria-label={info.name}
      onClick={() => {
        sheets.open({ kind: 'seal', uid: seal.uid })
      }}
      className="relative flex aspect-square min-w-0 flex-1 cursor-pointer items-center justify-center rounded-control"
    >
      <SealArt id={seal.id} className={cn('size-full max-w-16', asleep && 'opacity-35 grayscale')} />
      {asleep && <span className="absolute top-0 end-0 font-decree text-16 text-glaze">z</span>}
      {GROWS.has(seal.id) && seal.grow > 0 && (
        <span dir="ltr" className="absolute -bottom-1 rounded-full bg-lapis-deep/90 px-1.5 font-num text-11 font-bold leading-tight text-jade">{grow}</span>
      )}
      {pulse && <FloatWord key={pulse.n} pulse={pulse} />}
    </button>
  )
}
