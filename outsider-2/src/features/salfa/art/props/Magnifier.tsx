import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { P } from '../ink'
import { ring } from '../faces/geometry'

/** A detective's magnifying glass: a brass rim, a wooden handle. */
export function Magnifier({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 60L84 84" stroke={P.ink} strokeWidth={15} />
        <path d="M60 60L84 84" stroke="#9a5b34" strokeWidth={9.6} />
        <path d="M63.4 65.6L79.6 81.8" stroke="#c98552" strokeWidth={2.4} />
        <path d="M55.6 55.6L61 61" stroke={P.ink} strokeWidth={16} />
        <path d="M55.6 55.6L61 61" stroke={P.brass} strokeWidth={10.6} />
        <path d={ring(40, 40, 22)} fill={P.glass} fillOpacity={0.75} stroke={P.ink} strokeWidth={12} />
        <path d={ring(40, 40, 22)} stroke={P.brass} strokeWidth={6.6} />
        <path d="M24.6 40.8C24.6 31.6 31.4 25 39.6 24.6" stroke={P.brassLit} strokeWidth={2.2} transform="translate(-4 -4) scale(1.1)" />
        <path d="M28 38C28.6 32.6 32.6 28.6 38 28" stroke={P.white} strokeWidth={3.2} />
        <path d="M31.6 46.4L33 48" stroke={P.white} strokeWidth={3.2} />
      </g>
    </svg>
  )
}
