import { cn } from '@/lib/utils'
import { num } from '../kit'
import { P } from '../palette'
import { stripes } from './stripes'

/** A yellow and black hazard band, 20 high and `count` stripes long (200 wide by
 *  default), lit along its top edge, inked top and bottom; open at the ends, so bands
 *  laid end to end run on. */
export function Warning({ count = 10, className }: { count?: number; className?: string }) {
  const w = count * 20
  return (
    <svg viewBox={`0 0 ${num(w)} 20`} preserveAspectRatio="xMidYMid slice" aria-hidden className={cn('art', className)}>
      <rect width={w} height={20} fill={P.yellow} />
      <path d={stripes(w, 20)} fill={P.ink} />
      <rect width={w} height={2.6} fill={P.yellowLit} opacity={0.55} />
      <rect y={16.4} width={w} height={2.4} fill={P.ink} opacity={0.3} />
      <path d={`M0 0.8H${num(w)}M0 19.2H${num(w)}`} stroke={P.ink} strokeWidth={1.6} />
    </svg>
  )
}
