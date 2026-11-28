import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// The carp in side view, head left: the body and forked tail in one outline,
// its dark back and pale belly, the fins, gill line, scales and eye.
const FISH = 'M10 52C16 36 32 28 50 30C61 31 69 38 73 46L87 30Q92 28 91 34L84 52L91 70Q92 76 87 74L73 58C69 66 61 73 50 74C32 76 16 68 10 52Z'
const BACK = 'M14 44C22 34 36 30 50 31C60 32 68 38 72 46Q60 38 46 38Q28 38 14 44Z'
const BELLY = 'M14 60Q30 66 48 66Q62 66 72 58C68 66 60 72 50 73C34 75 20 70 14 60Z'
const DORSAL = 'M34 34Q38 20 50 19Q62 19 68 38Z'
const FIN = 'M42 62Q48 74 58 72Q56 64 50 60Z'
const GILL = 'M30 38Q24 52 30 66'
const SCALE = 'M-2 -5Q4 0 -2 5'
const SCALES = [
  [44, 42],
  [44, 54],
  [53, 48],
  [53, 60],
  [62, 42],
  [62, 54],
] as const

/** سمچة: a masgouf carp in side view, silver-grey with its big tail. */
export function Fish({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FISH} fill={P.ink} transform="translate(0 3)" />
        <path d={DORSAL} fill={P.stoneDeep} />
        <path d="M44 22L46 32M54 21L54 32" fill="none" stroke={P.stone} strokeWidth={2.2} />
        <path d={FISH} fill={P.stone} />
        <path d={BACK} fill={P.stoneDeep} stroke="none" />
        <path d={BELLY} fill={P.stoneLit} stroke="none" />
        <path d="M84 52L76 52" fill="none" stroke={P.stoneDeep} strokeWidth={2.4} />
        {SCALES.map(([x, y]) => (
          <path key={str`${x} ${y}`} d={SCALE} fill="none" stroke={P.stoneDeep} strokeWidth={2.2} transform={str`translate(${x} ${y})`} />
        ))}
        <path d={FISH} fill="none" />
        <path d={GILL} fill="none" strokeWidth={2.6} />
        <path d={FIN} fill={P.stoneDeep} />
        <circle cx={21} cy={47} r={5} fill={P.white} />
        <circle cx={21.5} cy={47} r={2.2} fill={P.ink} stroke="none" />
      </g>
    </svg>
  )
}
