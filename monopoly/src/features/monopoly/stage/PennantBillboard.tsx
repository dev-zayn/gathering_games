import { Pennant } from '@/features/monopoly/art/props'
import { cn } from '@/lib/utils'
import { bbAt } from './lib/css'
import type { Point } from './lib/spots'
import { useFresh } from './use-fresh'

/** A flag planted on an owned deed, dropping in with a bounce when ownership appears. */
export function PennantBillboard({ at, color }: { at: Point; color: string }) {
  const fresh = useFresh()
  return (
    <div className="st-bb st-bb-at" style={bbAt(at.x, at.y)}>
      <div className={cn('st-pennant-seat', fresh && 'st-in-pennant')}>
        <Pennant color={color} className="st-pennant" />
      </div>
    </div>
  )
}
