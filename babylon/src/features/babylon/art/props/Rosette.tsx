import { cn } from '@/lib/utils'
import { circle } from '../geom'
import { P } from '../palette'
import { Relief } from '../Relief'
import { GOLD, WHITE } from '../tones'
import { CROWN, PETALS, VEINS } from './petals'

/** The gate's rosette: twelve white petals round a gold crown and a lapis heart. */
export function Rosette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <Relief figure={{ parts: [PETALS], cuts: VEINS }} tone={WHITE} rim={1.2} edge={1.5} cut={1.4} />
      <Relief figure={{ parts: [`${CROWN}${circle(50, 50, 14)}`] }} tone={GOLD} rim={1} edge={1.4} />
      <path d={circle(50, 50, 7.4)} fill={P.lapis} stroke={P.lapisDeep} strokeWidth={1.4} />
      <path d={circle(48.2, 48.2, 2.4)} fill={P.glaze} />
    </svg>
  )
}
