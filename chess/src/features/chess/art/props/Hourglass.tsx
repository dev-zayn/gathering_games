import { cn } from '@/lib/utils'
import { INK, P } from './palette'

const GLASS = 'M33 17C32 33 47 41 48 50C47 59 32 67 33 83H67C68 67 53 59 52 50C53 41 68 33 67 17Z'
const SAND = '#e3b55c'
const SAND_SHADE = '#b8873a'
const MOUND = 'M35.2 71Q50 61 64.8 71C66.6 75 67 79 67 83H33C33 79 33.4 75 35.2 71Z'
const MOUND_SHADE = 'M56 65.4Q61.5 67.6 64.8 71C66.6 75 67 79 67 83H57Q58.5 73 56 65.4Z'

/** Time: a brass-framed hourglass, its sand nearly all run into the lower bulb. */
export function Hourglass({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        {/* the glass and its sand */}
        <path d={GLASS} fill="#e4f1ec" />
        <path d="M44.5 43.6Q50 41.8 55.5 43.6L51 49H49Z" fill={SAND} strokeWidth={1.6} />
        <path d="M50 50V66" stroke={SAND} strokeWidth={1.6} />
        <path d={MOUND} fill={SAND} strokeWidth={2} />
        <path d={MOUND_SHADE} fill={SAND_SHADE} stroke="none" />
        <path d="M37.5 21C37.5 28 40.5 33 44 37" fill="none" stroke="#ffffff" strokeWidth={2.6} />
        <path d="M44 60C40.5 63.5 38 66 37 69" fill="none" stroke="#ffffff" strokeWidth={2.6} />
        <path d={GLASS} fill="none" />
        {/* the posts */}
        <path d="M24 16V84M76 16V84" stroke={P.ink} strokeWidth={6.5} />
        <path d="M24 16V84" stroke={P.brass} strokeWidth={3.2} />
        <path d="M76 16V84" stroke={P.brassShade} strokeWidth={3.2} />
        <ellipse cx={24} cy={50} rx={4.2} ry={3} fill={P.brass} strokeWidth={2.2} />
        <ellipse cx={76} cy={50} rx={4.2} ry={3} fill={P.brassShade} strokeWidth={2.2} />
        {/* the plates */}
        <rect x={16} y={9} width={68} height={9} rx={3} fill={P.brass} />
        <path d="M70 10.5H82.5V16.5H70Z" fill={P.brassShade} stroke="none" />
        <rect x={16} y={9} width={68} height={9} rx={3} fill="none" />
        <rect x={16} y={82} width={68} height={9} rx={3} fill={P.brass} />
        <path d="M70 83.5H82.5V89.5H70Z" fill={P.brassShade} stroke="none" />
        <rect x={16} y={82} width={68} height={9} rx={3} fill="none" />
        <path d="M21 13H40M21 86H40" stroke={P.brassLight} strokeWidth={2} />
      </g>
    </svg>
  )
}
