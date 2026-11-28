import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Sitting, facing us: the ears, the round head, the pear of a body, the tail.
const EAR_L = 'M33 30L30 8L47 20Z'
const EAR_R = 'M67 30L70 8L53 20Z'
const HEAD = 'M29 35Q29 18 50 18Q71 18 71 35Q71 52 50 52Q29 52 29 35Z'
const BODY = 'M36 48Q24 62 26 80Q27 88 38 88H62Q73 88 74 80Q76 62 64 48Z'
const TAIL = 'M72 84Q88 84 88 68Q88 58 80 55'
const BIB = 'M41 52Q50 60 59 52Q61 70 50 76Q39 70 41 52Z'
const PAWS = 'M36 88Q36 80 43 80Q49 80 49 88M51 88Q51 80 57 80Q64 80 64 88'

/** بزّونة: a grey cat sitting up, pointed ears, its tail curled round. */
export function Cat({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={BODY} fill={P.ink} transform="translate(0 3)" />
        <path d={TAIL} fill="none" strokeWidth={11} />
        <path d={TAIL} fill="none" stroke={P.stone} strokeWidth={5.4} />
        <path d={BODY} fill={P.stone} />
        <path d={BIB} fill={P.stoneLit} stroke="none" />
        <path d={PAWS} fill={P.stoneLit} />
        <path d={EAR_L} fill={P.stone} />
        <path d={EAR_R} fill={P.stone} />
        <path d="M35 25L34 15L41 21Z M65 25L66 15L59 21Z" fill={P.pink} stroke="none" />
        <path d={HEAD} fill={P.stone} />
        <path d="M45 22L46 27M50 21V27M55 22L54 27" fill="none" stroke={P.stoneDeep} strokeWidth={2.4} />
        <ellipse cx={41} cy={35} rx={3} ry={4} fill={P.ink} stroke="none" />
        <ellipse cx={59} cy={35} rx={3} ry={4} fill={P.ink} stroke="none" />
        <path d="M47 41H53L50 44Z" fill={P.pinkDeep} strokeWidth={1.6} />
      </g>
    </svg>
  )
}
