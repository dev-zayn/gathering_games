import { cn } from '@/lib/utils'
import { EUPHRATES, SHATT, TIGRIS } from './RiverMap'

/** Light on the water: dashes along the rivers, for one shimmer layer to slide and fade. */
export function RiverGlints({ className, offset = 0 }: { className?: string; offset?: number }) {
  return (
    <svg viewBox="0 0 720 720" className={cn('art', className)} aria-hidden>
      <g fill="none" stroke="#e5fffb" strokeLinecap="round" strokeWidth="3.5" strokeDasharray="14 58" strokeDashoffset={offset}>
        <path d={TIGRIS} />
        <path d={EUPHRATES} />
        <path d={SHATT} />
      </g>
    </svg>
  )
}
