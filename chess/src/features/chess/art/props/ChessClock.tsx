import { cn } from '@/lib/utils'
import { INK, P } from './palette'

const CASE = 'M10 40Q10 34 16 34H84Q90 34 90 40V80Q90 84 86 84H14Q10 84 10 80Z'
const CASE_SHADE = 'M76 34H84Q90 34 90 40V80Q90 84 86 84H76Z'
const TICKS = (cx: number) =>
  `M${String(cx)} 47.5V50.5M${String(cx + 12.5)} 60H${String(cx + 9.5)}M${String(cx)} 72.5V69.5M${String(cx - 12.5)} 60H${String(cx - 9.5)}`

/** A dial: white face, brass bezel, the quarters, two hands. */
function dial(cx: number, minute: string, hour: string) {
  return (
    <g>
      <circle cx={cx} cy={60} r={16} fill={P.brass} />
      <path d={`M${String(cx + 6)} 45.2A16 16 0 0 1 ${String(cx + 6)} 74.8A16.5 16.5 0 0 0 ${String(cx + 6)} 45.2Z`} fill={P.brassShade} stroke="none" />
      <circle cx={cx} cy={60} r={12.5} fill={P.ivoryLight} strokeWidth={2.4} />
      <path d={TICKS(cx)} fill="none" strokeWidth={2.2} />
      <path d={minute} fill="none" strokeWidth={2.4} />
      <path d={hour} fill="none" strokeWidth={3.2} />
      <circle cx={cx} cy={60} r={1.8} fill={P.ink} stroke="none" />
    </g>
  )
}

/** A walnut chess clock with two dials; the left button is pressed down. */
export function ChessClock({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        {/* the buttons: left pressed into the case, right standing up */}
        <rect x={25} y={29} width={14} height={6} rx={1.5} fill={P.brassShade} />
        <rect x={22} y={25.5} width={20} height={5} rx={2.5} fill={P.brass} />
        <rect x={64} y={21} width={8} height={14} fill={P.brassShade} />
        <rect x={58} y={16} width={20} height={6} rx={3} fill={P.brass} />
        <path d="M61 18.5H68" stroke={P.brassLight} strokeWidth={2} />
        {/* the case */}
        <path d={CASE} fill={P.walnut} />
        <path d={CASE_SHADE} fill={P.walnutShade} stroke="none" />
        <path d="M14 42V78" stroke={P.walnutLight} strokeWidth={2.4} />
        <path d={CASE} fill="none" />
        <path d="M10 41H90" fill="none" strokeWidth={2.2} />
        {/* the feet */}
        <rect x={16} y={83} width={12} height={6} rx={2} fill={P.brass} />
        <rect x={72} y={83} width={12} height={6} rx={2} fill={P.brass} />
        {/* the dials: left at rest, right running */}
        {dial(30, 'M30 60V50', 'M30 60L36 63')}
        {dial(70, 'M70 60L77 54', 'M70 60L66 54.5')}
        {/* the turquoise tile between them */}
        <path d="M50 54L54 60L50 66L46 60Z" fill={P.turquoise} strokeWidth={2.2} />
        <path d="M50 56.5L48 60" stroke={P.turquoiseLight} strokeWidth={1.4} />
      </g>
    </svg>
  )
}
