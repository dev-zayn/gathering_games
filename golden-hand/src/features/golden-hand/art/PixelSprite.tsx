import { cn } from '@/lib/utils'
import type { Cloth } from './pixel'
import { Pixels } from './Pixels'

/** A pixel sprite as one SVG: square pixels, crisp edges, the viewBox its grid. `cloth` colours a court card's `s S z`. */
export function PixelSprite({ rows, className, cloth }: { rows: readonly string[]; className?: string; cloth?: Cloth }) {
  return (
    <svg viewBox={`0 0 ${String(rows[0]?.length ?? 0)} ${String(rows.length)}`} aria-hidden className={cn('art', className)} shapeRendering="crispEdges">
      <Pixels rows={rows} cloth={cloth} />
    </svg>
  )
}
