import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P } from '../ink'

// The cube's three faces; each face's pips are drawn on a 100 square mapped onto it.
const CUBE = 'M50 12L86 30V70L50 88L14 70V30Z'
const TOP = 'M50 12L86 30L50 48L14 30Z'
const LEFT = 'M14 30L50 48V88L14 70Z'
const RIGHT = 'M50 48L86 30V70L50 88Z'
const ON_TOP = 'matrix(0.36 -0.18 0.36 0.18 14 30)'
const ON_LEFT = 'matrix(0.36 0.18 0 0.4 14 30)'
const ON_RIGHT = 'matrix(0.36 -0.18 0 0.4 50 48)'

/** زار: a white die turned to show three faces, one, two and three. */
export function Die({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={CUBE} fill={P.ink} transform="translate(0 3)" />
        <path d={TOP} fill={P.white} />
        <path d={LEFT} fill={P.stoneLit} />
        <path d={RIGHT} fill={P.creamDeep} />
        <g fill={P.night} stroke="none">
          <circle cx={50} cy={50} r={17} transform={ON_TOP} />
          <g transform={ON_LEFT}>
            <circle cx={28} cy={28} r={13} />
            <circle cx={72} cy={72} r={13} />
          </g>
          <g transform={ON_RIGHT}>
            <circle cx={24} cy={24} r={12} />
            <circle cx={50} cy={50} r={12} />
            <circle cx={76} cy={76} r={12} />
          </g>
        </g>
        <path d={CUBE} fill="none" />
      </g>
    </svg>
  )
}
