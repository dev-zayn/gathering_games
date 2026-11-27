import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from '../ink'
import { oval, ring } from '../faces/geometry'

const CHAIN = oval(50, 4, 2.6, 4.2) + oval(50, 11.2, 1.2, 4.2) + oval(50, 18.4, 2.6, 4.2) + oval(50, 25.6, 1.2, 4.2)
const GLASS = 'M34 56H66L72.4 82L64.4 108H35.6L27.6 82Z'

/** A brass lantern (فانوس) hanging on a short chain from the top edge, lit. Under
 *  `.live` it sways gently from the top (`.lamp-sway`). viewBox 0 0 100 150. */
export function Lamp({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 150" className={cn('art', className)} style={style} aria-hidden>
      <g className="lamp-sway">
        <path d={ring(50, 82, 40)} fill={P.saffronLit} fillOpacity={0.16} />
        <path d={ring(50, 82, 28)} fill={P.saffronLit} fillOpacity={0.2} />
        <g {...INK}>
          <path d={CHAIN} fill="none" strokeWidth={4.6} />
          <path d={CHAIN} fill="none" stroke={P.brass} strokeWidth={2} />
          <path d={ring(50, 33, 3.6)} fill="none" strokeWidth={4.6} />
          <path d={ring(50, 33, 3.6)} fill="none" stroke={P.brass} strokeWidth={2} />
          {/* the glass, lit, and the flame */}
          <path d={GLASS} fill={P.saffronLit} />
          <path d="M50 70Q56.4 78 54.4 86Q52.6 91.4 50 91.4Q47.4 91.4 45.6 86Q43.6 78 50 70Z" fill={P.white} stroke={P.saffron} strokeWidth={2.4} />
          <path d="M42 56L37.6 82L42.6 108M50 56V108M58 56L62.4 82L57.4 108" fill="none" stroke={P.brassDeep} strokeWidth={2.4} />
          <path d="M27.6 82H72.4" fill="none" strokeWidth={5.4} />
          <path d="M27.6 82H72.4" fill="none" stroke={P.brass} strokeWidth={2.6} />
          {/* the pierced cap */}
          <path d="M33 52Q35 40 50 36.6Q65 40 67 52Z" fill={P.brass} />
          <path d="M60.6 41.4Q65.4 45 66.4 52H60.6Z" fill={P.brassDeep} stroke="none" />
          <path d="M39.4 47.6h0.01M45 44.4h0.01M50 43.4h0.01M55 44.4h0.01M60.6 47.6h0.01" fill="none" strokeWidth={2.6} />
          <path d="M30 52H70Q71.6 52 71.6 54V56.4H28.4V54Q28.4 52 30 52Z" fill={P.brassDeep} />
          <path d="M38 47Q41 41.6 47 39.6" fill="none" stroke={P.brassLit} strokeWidth={2.2} />
          {/* the base and its drop */}
          <path d="M35.6 108H64.4L60 116H40Z" fill={P.brass} />
          <path d="M45 116H55L50 127Z" fill={P.brassDeep} />
          <path d={ring(50, 130, 3.4)} fill={P.pome} strokeWidth={2} />
        </g>
      </g>
    </svg>
  )
}
