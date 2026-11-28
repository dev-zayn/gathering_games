import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// Back to front: the back cover, the block of pages showing at the side and
// the foot, the front cover with its spine strip, then the brass corners.
const BACK = 'M24 22H82Q86 22 86 26V85Q86 89 82 89H24Z'
const PAGES = 'M22 17H77Q81 17 81 21V82Q81 85 78 85H22Z'
const COVER = 'M14 15Q14 11 18 11H69Q73 11 73 15V78Q73 82 69 82H18Q14 82 14 78Z'
const SPINE = 'M15.5 15Q15.5 12.5 18 12.5H24V80.5H18Q15.5 80.5 15.5 78Z'
const CORNERS = 'M58 11H69Q73 11 73 15V26ZM73 67V78Q73 82 69 82H58Z'
const BADGE = 'M48.5 34L58 46.5L48.5 59L39 46.5Z'

/** كتاب: a closed green hardback, brass corners, cream page edges. */
export function Book({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={BACK} fill={P.leafDeep} />
        <path d={PAGES} fill={P.cream} />
        <path d="M77 24V79M28 82.5H72" fill="none" stroke={P.creamDeep} strokeWidth={2.2} />
        <path d={COVER} fill={P.leaf} />
        <path d={SPINE} fill={P.leafDeep} stroke="none" />
        <path d="M24 12V81" fill="none" strokeWidth={2.6} />
        <path d="M29 18H52" fill="none" stroke={P.leafLit} strokeWidth={3} />
        <path d={BADGE} fill={P.brass} />
        <path d={CORNERS} fill={P.brass} />
      </g>
    </svg>
  )
}
