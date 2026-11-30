import { cn } from '@/lib/utils'
import { INK, P } from './palette'

const POINTS = 'M19 66L13 35L31 50L33 25L45 45L50 15L55 45L67 25L69 50L87 35L81 66Z'
const POINTS_SHADE = 'M58 66L55 45L67 25L69 50L87 35L81 66Z'
const POINTS_LIGHT = 'M18.5 52L16.6 41.5L21.5 45.8L22.5 53Z'
const BAND = 'M18 63Q50 71 82 63V79Q50 88 18 79Z'
const BAND_SHADE = 'M66 66.6Q75 65.4 82 63V79Q75 81.6 66 82.8Z'
const TIPS: readonly (readonly [number, number, number])[] = [
  [13, 35, 4],
  [33, 25, 4.2],
  [50, 15, 4.8],
  [67, 25, 4.2],
  [87, 35, 4],
]
const PEARLS: readonly (readonly [number, number])[] = [
  [24, 73],
  [41, 75.5],
  [59, 75.5],
  [76, 73],
]

/** The victor's crown: brass points tipped with pearls, turquoise set in the band. */
export function Crown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={POINTS} fill={P.brass} />
        <path d={POINTS_SHADE} fill={P.brassShade} stroke="none" />
        <path d={POINTS_LIGHT} fill={P.brassLight} stroke="none" />
        <path d={POINTS} fill="none" />
        {TIPS.map(([x, y, r]) => (
          <g key={String(x)}>
            <circle cx={x} cy={y} r={r} fill={P.pearl} />
            <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill={P.ivoryLight} stroke="none" />
          </g>
        ))}
        <path d={BAND} fill={P.brass} />
        <path d={BAND_SHADE} fill={P.brassShade} stroke="none" />
        <path d={BAND} fill="none" />
        <path d="M20 67.5Q50 75.5 80 67.5" fill="none" stroke={P.brassShade} strokeWidth={1.6} />
        {/* the stones */}
        <ellipse cx={50} cy={76} rx={6} ry={7} fill={P.turquoise} strokeWidth={2.4} />
        <path d="M47.5 72.5Q48.5 70.8 50.5 70.6" fill="none" stroke={P.turquoiseLight} strokeWidth={1.8} />
        <path d="M32.5 68.5L36.5 73.5L32.5 78.5L28.5 73.5Z" fill={P.turquoise} strokeWidth={2.2} />
        <path d="M67.5 68.5L71.5 73.5L67.5 78.5L63.5 73.5Z" fill={P.turquoiseShade} strokeWidth={2.2} />
        {PEARLS.map(([x, y]) => (
          <circle key={String(x)} cx={x} cy={y} r={2.2} fill={P.pearl} strokeWidth={1.6} />
        ))}
      </g>
    </svg>
  )
}
