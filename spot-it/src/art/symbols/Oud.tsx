import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Drawn upright and leaned over: the pear body, the rosette, the neck and pegbox.
const BODY = 'M45 30.6C54 30.6 59.4 37.8 64.8 46.8C73.8 59.4 70.2 79.2 55.8 82.8C50.4 84.6 39.6 84.6 34.2 82.8C19.8 79.2 16.2 59.4 25.2 46.8C30.6 37.8 36 30.6 45 30.6Z'
const SIDE = 'M64.8 46.8C73.8 59.4 70.2 79.2 55.8 82.8C63 75.6 67.5 61.2 64.8 46.8Z'
const NECK = 'M40.5 34.2V14.4H49.5V34.2Z'
const PEGBOX = 'M40.5 15.3L30.6 8.1Q29.7 5.4 32.4 4.5L36.9 3.6L50.4 13.5Z'
const PEGS = 'M32.4 3.6L29.7 0M37.8 5.4L36 0.9M34.2 9L29.7 10.8M38.7 11.7L35.1 14.4'

/** عود: an oud, a pear of a body with a round rosette, its pegbox bent back. */
export function Oud({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK} transform="translate(4 8) rotate(30 50 50)">
        <path d={PEGS} fill="none" strokeWidth={5.6} />
        <path d={PEGS} fill="none" stroke={P.woodLit} strokeWidth={2.4} />
        <path d={PEGBOX} fill={P.woodDeep} />
        <path d={NECK} fill={P.woodDeep} />
        <path d={BODY} fill={P.woodLit} />
        <path d={SIDE} fill={P.wood} stroke="none" />
        <path d={BODY} fill="none" />
        <circle cx={45} cy={52.2} r={7.6} fill={P.woodDeep} />
        <circle cx={45} cy={52.2} r={3.6} fill="none" stroke={P.woodLit} strokeWidth={2} />
        <path d="M36 72H54" fill="none" strokeWidth={4.6} />
        <path d="M43.2 34V70M46.8 34V70" fill="none" stroke={P.cream} strokeWidth={1.2} />
      </g>
    </svg>
  )
}
