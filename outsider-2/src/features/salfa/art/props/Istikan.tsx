import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from '../ink'
import { oval } from '../faces/geometry'

const GLASS =
  'M32 18C32 34 39 40 39 51C39 61 35 66 35 76H65C65 66 61 61 61 51C61 40 68 34 68 18Z'
const TEA = 'M33 27C34.4 37 39 42 39 51C39 61 35 66 35 76H65C65 66 61 61 61 51C61 42 65.6 37 67 27Z'

/** One istikan of red tea on its saucer, a gold rim and a spoon: the points icon. */
export function Istikan({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={oval(50, 82, 38, 12.4)} fill={P.ink} transform="translate(0 3)" />
        <path d={oval(50, 80, 38, 12.4)} fill={P.white} />
        <path d={oval(50, 79, 25, 6.8)} fill="none" stroke={P.brass} strokeWidth={2.4} />
        <path d="M62 30L78 4" fill="none" strokeWidth={6} />
        <path d="M62 30L78 4" fill="none" stroke="#d8d4cc" strokeWidth={2.6} />
        <path d={TEA} fill={P.tea} stroke="none" />
        <path d={oval(50, 27, 17, 3.6)} fill={P.teaLit} stroke="none" />
        <path d="M58 41C57 47 56.6 52 57.2 58" fill="none" stroke="#8a2f14" strokeWidth={3} />
        <path d={GLASS} fill={P.glass} fillOpacity={0.18} />
        <path d={oval(50, 18, 18, 4)} fill={P.glass} fillOpacity={0.5} stroke={P.brassDeep} strokeWidth={2.2} />
        <path d="M38.4 30C40 38 43.6 43 43.6 51" fill="none" stroke={P.white} strokeOpacity={0.85} strokeWidth={3} />
        <path d="M38.8 70L40 64" fill="none" stroke={P.white} strokeOpacity={0.85} strokeWidth={3} />
      </g>
    </svg>
  )
}
