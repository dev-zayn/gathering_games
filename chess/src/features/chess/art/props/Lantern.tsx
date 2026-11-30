import { useId } from 'react'
import { cn } from '@/lib/utils'
import { INK, P, star8 } from './palette'

const STAR = star8(50, 52, 10.5, 8)
const SIDE_STARS = [star8(35.5, 46, 3.4, 2.6), star8(35.5, 58, 3.4, 2.6), star8(64.5, 46, 3.4, 2.6), star8(64.5, 58, 3.4, 2.6)].join('')

/** The body: three of its eight panels, a little wider at the shoulder. */
const BODY = 'M30 35H70L67 70H33Z'
const BODY_SHADE = 'M58 35H70L67 70H58Z'
const PANELS = 'M41 35L42 70M59 35L58 70'
const DOME = 'M33 32C33 23 43 20 50 14C57 20 67 23 67 32Z'
const DOME_SHADE = 'M54 17.5C59 21.5 67 24 67 32H57C57 26 56 21 54 17.5Z'
const FOOT = 'M33 73C35 80 44 83 50 88C56 83 65 80 67 73Z'
const FOOT_SHADE = 'M56 84C60 80.5 65 79 67 73H58C58 77 57.5 81 56 84Z'

/** A hanging brass lantern of the House of Wisdom, light through its pierced stars.
 *  The light flickers only under `.live` (props.css). */
export function Lantern({ className }: { className?: string }) {
  const halo = `lantern-halo-${useId().replace(/[^\w-]/g, '')}`
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <defs>
        <radialGradient id={halo}>
          <stop offset="0" stopColor={P.glow} stopOpacity={0.55} />
          <stop offset="0.45" stopColor={P.glow} stopOpacity={0.2} />
          <stop offset="1" stopColor={P.glow} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle className="lantern-halo" cx={50} cy={52} r={48} fill={`url(#${halo})`} />
      <g {...INK}>
        {/* the chain */}
        <path d="M50 -2V12" fill="none" strokeWidth={3} />
        <ellipse cx={50} cy={4} rx={2.2} ry={3.4} fill="none" stroke={P.brass} strokeWidth={2} />
        <circle cx={50} cy={12.5} r={3} fill={P.brass} strokeWidth={2.4} />
        {/* the dome */}
        <path d={DOME} fill={P.brass} />
        <path d={DOME_SHADE} fill={P.brassShade} stroke="none" />
        <path d="M40 27C41 23 44 20.5 47 18.5" fill="none" stroke={P.brassLight} strokeWidth={2.2} />
        <path d={DOME} fill="none" />
        {/* the body and its glowing windows */}
        <path d={BODY} fill={P.brass} />
        <path d={BODY_SHADE} fill={P.brassShade} stroke="none" />
        <g className="lantern-glow">
          <path d={STAR} fill={P.glow} strokeWidth={2.4} />
          <path d={star8(50, 52, 5, 3.8)} fill={P.glowCore} stroke="none" />
          <path d={SIDE_STARS} fill={P.glow} strokeWidth={1.8} />
        </g>
        <path d={PANELS} fill="none" strokeWidth={2.2} />
        <path d={BODY} fill="none" />
        {/* the rims */}
        <rect x={27} y={30.5} width={46} height={6} rx={2} fill={P.brass} />
        <path d="M62 31.5H71.5V35.5H62Z" fill={P.brassShade} stroke="none" />
        <rect x={27} y={30.5} width={46} height={6} rx={2} fill="none" />
        <path d="M33 33.5H36M39 33.5H42M45 33.5H48M51 33.5H54M57 33.5H60M63 33.5H66" stroke={P.glow} strokeWidth={2.2} />
        {/* the foot and its drop */}
        <path d={FOOT} fill={P.brass} />
        <path d={FOOT_SHADE} fill={P.brassShade} stroke="none" />
        <path d={FOOT} fill="none" />
        <rect x={29} y={68.5} width={42} height={6} rx={2} fill={P.brass} />
        <path d="M61 69.5H70V73.5H61Z" fill={P.brassShade} stroke="none" />
        <rect x={29} y={68.5} width={42} height={6} rx={2} fill="none" />
        <circle cx={50} cy={92} r={3.6} fill={P.brass} strokeWidth={2.4} />
      </g>
    </svg>
  )
}
