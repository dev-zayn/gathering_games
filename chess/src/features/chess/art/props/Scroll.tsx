import { cn } from '@/lib/utils'
import { INK, P } from './palette'

const ROLL = 'M18 38H80A8 11 0 0 1 80 60H18A8 11 0 0 1 18 38Z'
const ROLL_SHADE = 'M18 53H80A8 11 0 0 0 87.4 53.2A8 11 0 0 1 80 60H18Z'

/** The rules: a rolled paper scroll on a brass rod, tied and sealed in wax. */
export function Scroll({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK} transform="rotate(-14 50 50)">
        {/* the rod's ends */}
        <rect x={3} y={45} width={12} height={8} rx={2} fill={P.brass} />
        <circle cx={4} cy={49} r={5} fill={P.brass} />
        <rect x={85} y={45} width={12} height={8} rx={2} fill={P.brass} />
        <circle cx={96} cy={49} r={5} fill={P.brass} />
        {/* the paper */}
        <path d={ROLL} fill={P.ivory} />
        <path d={ROLL_SHADE} fill={P.ivoryShade} stroke="none" />
        <path d="M22 42.5H70" stroke={P.ivoryLight} strokeWidth={2.4} />
        <path d={ROLL} fill="none" />
        {/* the rolled end, its spiral round the rod */}
        <ellipse cx={18} cy={49} rx={8} ry={11} fill={P.ivoryShade} />
        <path d="M18 43.5A4.5 5.5 0 1 1 13.6 50A2.6 3 0 0 1 18 47" fill="none" strokeWidth={2} />
        <circle cx={18} cy={49} r={2} fill={P.brassShade} strokeWidth={1.6} />
        {/* the cord, its tails and the seal */}
        <path d="M52 38V60" stroke={P.turquoise} strokeWidth={5.5} strokeLinecap="butt" />
        <path d="M50 61L44 80L49 77.5L52 82Z" fill={P.turquoise} strokeWidth={2.2} />
        <path d="M55 61L59 80L54.5 77L52.5 81Z" fill={P.turquoiseShade} strokeWidth={2.2} />
        <path d="M52 51C59 50 61 55 60.5 59C60 64 55 67 51 66.5C46 66 43 62 43.5 58C44 53.5 47 51.5 52 51Z" fill={P.wax} />
        <circle cx={52} cy={58.8} r={4.6} fill="none" stroke={P.waxLight} strokeWidth={1.8} />
        <path d="M52 55.8L53 58L55.2 58.8L53 59.6L52 61.8L51 59.6L48.8 58.8L51 58Z" fill={P.waxLight} stroke="none" />
      </g>
    </svg>
  )
}
