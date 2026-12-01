import { cn } from '@/lib/utils'
import { P } from '../palette'
import { Admiral } from './Admiral'
import { Lieutenant } from './Lieutenant'
import { Major } from './Major'
import { Plate } from './Plate'

export type OfficerLevel = 'easy' | 'medium' | 'hard'

/** The computer's officers, each on its plate: الملازم (easy) on sea blue with one
 *  star, الرائد (medium) on radar green with two, الأدميرال (hard) on deep red with three. */
export function OfficerArt({ level, className }: { level: OfficerLevel; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      {level === 'easy' && (
        <Plate ground={P.seaLit} stars={1}>
          <Lieutenant />
        </Plate>
      )}
      {level === 'medium' && (
        <Plate ground={P.radarDeep} stars={2}>
          <Major />
        </Plate>
      )}
      {level === 'hard' && (
        <Plate ground={P.redDeep} stars={3}>
          <Admiral />
        </Plate>
      )}
    </svg>
  )
}
