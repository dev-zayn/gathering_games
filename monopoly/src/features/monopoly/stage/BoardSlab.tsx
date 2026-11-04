import { cn } from '@/lib/utils'
import { phaseOf } from './lib/daylight'
import { useShown } from './shown-store'

const SIDES = ['st-slab-0', 'st-slab-90', 'st-slab-180', 'st-slab-270'] as const

/** The board's thickness: four dark wooden faces under the plane. Only two are ever seen. */
export function BoardSlab() {
  const night = phaseOf(useShown().round) === 'night'
  return (
    <>
      {SIDES.map((side) => (
        <div key={side} className={`st-slab ${side}`}>
          <div className="st-slab-inlay" />
          <div className={cn('st-slab-dim', night && 'st-wash-on')} />
        </div>
      ))}
    </>
  )
}
