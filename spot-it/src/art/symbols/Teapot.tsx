import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// The round enamel pot on its foot, its domed lid, the short spout and the
// handle arched off its side; a white flower painted on the belly.
const FOOT = 'M37 80H63L65 85Q65 88 62 88H38Q35 88 35 85Z'
const BODY = 'M24 60Q24 38 50 38Q76 38 76 60Q76 83 50 83Q24 83 24 60Z'
const SHADE = 'M50 83Q76 83 76 60Q76 50 70 45Q72 76 46 83Z'
const LIT = 'M30 52Q34 42 46 41Q36 47 34 60Z'
const LID = 'M36 41Q37 30 50 29Q63 30 64 41Z'
const SPOUT = 'M28 68Q15 61 12 43Q11 38 15 37Q18 37 19 41Q22 51 31 53Z'
const HANDLE = 'M73 46Q90 44 88 60Q86 74 70 75'
// The flower's five petals around its middle.
const PETALS = [
  [44, 57.5],
  [49.2, 61.3],
  [47.2, 67.4],
  [40.8, 67.4],
  [38.8, 61.3],
] as const

/** قوري: the round indigo enamel teapot with a white flower on its side. */
export function Teapot({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FOOT} fill={P.ink} transform="translate(0 3)" />
        <path d={HANDLE} fill="none" strokeWidth={10} />
        <path d={HANDLE} fill="none" stroke={P.indigo} strokeWidth={4} />
        <path d={SPOUT} fill={P.indigo} />
        <path d={FOOT} fill={P.indigoDeep} />
        <path d={BODY} fill={P.indigo} />
        <path d={SHADE} fill={P.indigoDeep} stroke="none" />
        <path d={LIT} fill={P.indigoLit} stroke="none" />
        <path d={BODY} fill="none" />
        {PETALS.map(([x, y]) => (
          <circle key={str`${x} ${y}`} cx={x} cy={y} r={4.6} fill={P.white} stroke="none" />
        ))}
        <circle cx={44} cy={62.6} r={3} fill={P.sumac} stroke="none" />
        <path d={LID} fill={P.indigo} />
        <path d="M37 41H63" fill="none" stroke={P.white} strokeWidth={2.4} />
        <circle cx={50} cy={25} r={5} fill={P.indigoLit} />
        <path d="M31 62Q31 50 38 45" fill="none" stroke={P.white} strokeWidth={2.4} />
      </g>
    </svg>
  )
}
