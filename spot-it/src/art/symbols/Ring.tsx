import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The band seen from above its front (the hole and the far side's inner wall),
// then the bezel and its domed stone on top.
const BAND = 'M18 62a32 24 0 1 0 64 0a32 24 0 1 0 -64 0ZM27 60a23 15 0 1 0 46 0a23 15 0 1 0 -46 0Z'
const WALL = 'M27 60A23 15 0 0 1 73 60A23 10 0 0 0 27 60Z'
const BEZEL = 'M30 38a20 13 0 1 0 40 0a20 13 0 1 0 -40 0Z'
const STONE = 'M35 36Q35 22 50 22Q65 22 65 36Q65 44 50 44Q35 44 35 36Z'

/** محبس: a gold ring in three-quarter view, a big red agate stone on top. */
export function Ring({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={BAND} fill={P.brass} fillRule="evenodd" />
        <path d={WALL} fill={P.brassDeep} />
        <path d="M24 72Q33 82 50 83" fill="none" stroke={P.brassLit} strokeWidth={3} />
        <path d="M78 70Q74 76 66 80" fill="none" stroke={P.brassDeep} strokeWidth={3} />
        <path d={BEZEL} fill={P.brass} />
        <path d="M33 43Q40 50 50 50.5Q60 50 67 43" fill="none" stroke={P.brassDeep} strokeWidth={2.6} />
        <path d={STONE} fill={P.sumac} />
        <path d="M36.5 39Q42 43 50 43Q58 43 63.5 39Q60 41.5 50 41.5Q40 41.5 36.5 39Z" fill={P.sumacDeep} stroke={P.sumacDeep} strokeWidth={2} />
        <path d="M40 31Q42 26 48 25" fill="none" stroke={P.white} strokeWidth={3} />
        <path d={STONE} fill="none" />
      </g>
    </svg>
  )
}
