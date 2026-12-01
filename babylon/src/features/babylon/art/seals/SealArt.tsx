import { cn } from '@/lib/utils'
import { Relief } from '../Relief'
import { EMBLEMS } from './emblems'
import { SealBody } from './SealBody'
import { SEALS } from '@shared/run'
import { SEAL_STONE } from './stones'
import type { SealId } from '@shared/run/types'

/** A cylinder seal seen from the side, cut from its rarity's stone (limestone, lapis,
 *  gold-capped carnelian), its emblem carved on it in relief. */
export function SealArt({ id, className }: { id: SealId; className?: string }) {
  const stone = SEAL_STONE[SEALS[id].rarity]
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <SealBody stone={stone} />
      <g transform="translate(0 4)">
        <Relief figure={EMBLEMS[id]} tone={stone.relief} rim={1.2} edge={1.5} cut={1.8} />
      </g>
    </svg>
  )
}
