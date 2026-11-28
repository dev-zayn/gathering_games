import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The glass's waisted outline, and the saucer under it.
const GLASS = 'M33 22H67Q68 22 67.6 24L62 50Q60 58 63 66L65 76Q65 80 61 80H39Q35 80 35 76L37 66Q40 58 38 50L32.4 24Q32 22 33 22Z'
const TEA = 'M35.4 34H64.6L61 50Q59 58 62 66L63.6 75Q63.6 77 61 77H39Q36.4 77 36.4 75L38 66Q41 58 39 50Z'
const SAUCER = 'M16 82Q16 76 30 76H70Q84 76 84 82Q84 88 70 88H30Q16 88 16 82Z'

/** استكان: a waisted glass of dark tea on its saucer, a spoon leaning in. */
export function Istikan({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={SAUCER} fill={P.ink} transform="translate(0 3)" />
        <path d={SAUCER} fill={P.cream} />
        <path d="M22 82Q22 79 32 79H68Q78 79 78 82" fill="none" stroke={P.creamDeep} strokeWidth={2.4} />
        <path d="M58 10L52 46" stroke={P.stoneDeep} strokeWidth={4.5} />
        <path d="M58 10L52 46" stroke={P.stoneLit} strokeWidth={1.6} />
        <path d={GLASS} fill={P.ice} />
        <path d={TEA} fill={P.copper} stroke="none" />
        <path d="M36.6 40H63.4L62.6 44H37.4Z" fill={P.copperLit} stroke="none" />
        <path d={GLASS} fill="none" />
        <path d="M40 27L42.5 48M43 62L41 74" fill="none" stroke={P.white} strokeWidth={2.4} />
      </g>
    </svg>
  )
}
