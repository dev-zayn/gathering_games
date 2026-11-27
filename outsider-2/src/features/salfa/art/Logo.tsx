import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from './ink'

const FONT = "'Baloo Bhaijaan 2', sans-serif"
const BUBBLE =
  'M106 34C164 34 206 48 206 79C206 108 166 124 106 124C95 124 85 123 75 121L42 142L51 114C25 106 8 94 8 79C8 48 48 34 106 34Z'
const TAG = 'M187 8H237Q244 8 244 15V41Q244 48 237 48H187Q180 48 180 41V15Q180 8 187 8Z'

/** «برا السالفة»: «السالفة» (the talk) in a big cream speech bubble, and «برا» (outside)
 *  on a pomegranate tag flying out past its edge. Under `.live` the tag wiggles. */
export function Logo({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 260 150" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={BUBBLE} fill={P.ink} transform="translate(0 7)" />
        <path d={BUBBLE} fill={P.paper} strokeWidth={3.4} />
        <path d="M24 68C31 53 58 44 90 42.4" fill="none" stroke={P.white} strokeWidth={4} />
        <text
          x={104}
          y={101}
          textAnchor="middle"
          direction="rtl"
          fontFamily={FONT}
          fontWeight={800}
          fontSize={52}
          fill={P.ink}
          stroke="none"
        >
          السالفة
        </text>
        <path d="M170 21L157 17.6M171.4 31L159 31M166 11.6L157.6 6.4" fill="none" strokeWidth={3} />
      </g>
      <g transform="rotate(-11 212 28)">
        <g className="logo-wiggle" {...INK}>
          <path d={TAG} fill={P.ink} transform="translate(0 5)" />
          <path d={TAG} fill={P.pome} strokeWidth={3.2} />
          <path d="M186 14H220" fill="none" stroke={P.pomeLit} strokeWidth={3} />
          <text
            x={212}
            y={41}
            textAnchor="middle"
            direction="rtl"
            fontFamily={FONT}
            fontWeight={800}
            fontSize={34}
            fill={P.paper}
            stroke="none"
          >
            برا
          </text>
        </g>
      </g>
    </svg>
  )
}
