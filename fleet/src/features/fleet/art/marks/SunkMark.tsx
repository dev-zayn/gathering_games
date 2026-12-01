import { cn } from '@/lib/utils'
import { INK, rivet } from '../kit'
import { P } from '../palette'

const PLATE = 'M18 8H82Q92 8 92 18V82Q92 92 82 92H18Q8 92 8 82V18Q8 8 18 8Z'
const PLATE_SHADE = 'M8 54H92V82Q92 92 82 92H18Q8 92 8 82Z'
const PLATE_LIT = 'M18 8H82Q92 8 92 18V20H8V18Q8 8 18 8Z'
const CROSS = 'M30 30L70 70M70 30L30 70'
const RIVETS = [rivet(17, 17), rivet(83, 17), rivet(17, 83), rivet(83, 83)]

/** A sunk craft's cell: a red steel plate stamped with a heavy ✕, riveted at its corners. */
export function SunkMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={PLATE} fill={P.red} stroke="none" />
        <path d={PLATE_SHADE} fill={P.redDeep} stroke="none" opacity={0.55} />
        <path d={PLATE_LIT} fill={P.redLit} stroke="none" />
        <path d={PLATE} fill="none" strokeWidth={6} />
        <path d={CROSS} fill="none" strokeWidth={17} strokeLinecap="square" />
        <path d={CROSS} fill="none" stroke={P.white} strokeWidth={8} strokeLinecap="square" />
        {RIVETS.map((r) => (
          <g key={r.d} stroke="none">
            <path d={r.d} fill={P.redDeep} />
            <path d={r.lit} fill={P.redLit} />
          </g>
        ))}
      </g>
    </svg>
  )
}
