import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P, str } from '../ink'
import { oval, ring } from '../faces/geometry'

const GLASS = 'M-5.8 -20C-5.8 -13.6 -3.6 -11.4 -3.6 -8C-3.6 -4.8 -4.8 -3 -4.8 -0.6H4.8C4.8 -3 3.6 -4.8 3.6 -8C3.6 -11.4 5.8 -13.6 5.8 -20Z'
const TEA = 'M-5.4 -16.4C-5 -13 -3.6 -11.2 -3.6 -8C-3.6 -4.8 -4.8 -3 -4.8 -0.6H4.8C4.8 -3 3.6 -4.8 3.6 -8C3.6 -11.2 5 -13 5.4 -16.4Z'
const STEAM = 'M0 -24C-3 -27 2.6 -29.6 0 -32.6C-2 -35 1.4 -36.6 0.4 -38.6'
const GLASSES = [
  { x: 23, y: 66, steam: 'tray-steam' },
  { x: 50, y: 77, steam: 'tray-steam tray-steam-late' },
  { x: 77, y: 66, steam: 'tray-steam tray-steam-later' },
] as const

/** The middle of the rug: a round brass tray seen from a little above, a teapot and
 *  three istikans of red tea. Under `.live` the steam rises off the glasses. */
export function TeaTray({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={oval(50, 67, 47, 26)} fill={P.ink} fillOpacity={0.28} stroke="none" />
        <path d={oval(50, 63, 47, 26)} fill={P.brassDeep} />
        <path d={oval(50, 61, 43, 23)} fill={P.brass} strokeWidth={1.8} />
        <path d={oval(50, 61, 33, 17)} fill="none" stroke={P.brassDeep} strokeWidth={1.4} strokeDasharray="0.01 3.6" />
        <path d="M13 56C16 46 30 40 46 38.6" fill="none" stroke={P.brassLit} strokeWidth={2.6} />
        {/* the teapot */}
        <path d="M60.6 43.6Q67.4 42 69.2 33.6L72.6 32.8Q71 46.4 61.4 49.4Z" fill={P.paper} />
        <path d="M39.6 38.6Q31.6 38.6 32.6 45.4Q33.6 49.4 39.8 48.4" fill="none" strokeWidth={5.4} />
        <path d="M39.6 38.6Q31.6 38.6 32.6 45.4Q33.6 49.4 39.8 48.4" fill="none" stroke={P.paper} strokeWidth={2.2} />
        <path d="M38 51.4C35.6 41 40.6 32.4 50 32.4C59.4 32.4 64.4 41 62 51.4Z" fill={P.paper} />
        <path d="M58.6 37.4C61.4 41 62 46 61 50.6H57.4C58.4 46 58.6 41.4 58.6 37.4Z" fill={P.paperDeep} stroke="none" />
        <path d="M41.6 36.6Q50 39.4 58.4 36.6" fill="none" stroke={P.brass} strokeWidth={2.2} />
        <path d="M44 33.4Q50 27.4 56 33.4Z" fill={P.paper} strokeWidth={2.2} />
        <path d={ring(50, 28.2, 2.2)} fill={P.pome} strokeWidth={1.8} />
        <path d="M43 44.6Q45.4 41.6 48 44.6M48.6 46.4Q51.6 47.6 53.6 45" fill="none" stroke={P.mint} strokeWidth={2} />
        <path d={ring(47.8, 44.6, 2.6)} fill={P.pome} strokeWidth={1.6} />
        {GLASSES.map((g) => (
          <g key={g.x} transform={str`translate(${g.x} ${g.y})`}>
            <path d={oval(0, 0, 11, 4.6)} fill={P.white} strokeWidth={2.2} />
            <path d={TEA} fill={P.tea} stroke="none" />
            <path d={oval(0, -16.4, 5.4, 1.4)} fill={P.teaLit} stroke="none" />
            <path d={GLASS} fill={P.glass} fillOpacity={0.2} strokeWidth={2.2} />
            <path d="M-3.4 -17Q-3 -12.6 -1.8 -9.6" fill="none" stroke={P.white} strokeWidth={1.4} />
            <path className={g.steam} d={STEAM} fill="none" stroke={P.white} strokeOpacity={0.9} strokeWidth={2} />
          </g>
        ))}
      </g>
    </svg>
  )
}
