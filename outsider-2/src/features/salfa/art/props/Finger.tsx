import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from '../ink'

const SKIN = '#f2c6a0'
const SHADE = '#d9a077'
const LIT = '#fbe1cb'

/** A cartoon hand pointing straight up: the fingertip at (50, 6), the wrist at the
 *  bottom centre in a saffron cuff. Rotate it (round its wrist) to aim at a seat. */
export function Finger({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the index finger */}
        <path d="M42 56V14Q42 5 50 5Q58 5 58 14V56Z" fill={SKIN} />
        <path d="M54.4 8.6Q58 10.4 58 14V54H54.4Z" fill={SHADE} stroke="none" />
        <path d="M45.4 15.6Q45.4 9.6 50 9.6Q54.6 9.6 54.6 15.6V18.4Q50 20 45.4 18.4Z" fill={LIT} strokeWidth={1.6} />
        <path d="M45.6 35.4Q50 36.8 54.4 35.4" fill="none" stroke={SHADE} strokeWidth={2} />
        {/* the fist */}
        <path d="M30 60Q30 48 40 48H60Q70 48 70 58V76Q70 90 56 90H44Q30 90 30 76Z" fill={SKIN} />
        <path d="M64.4 50.4Q70 52 70 58V76Q70 88 58 89.6Q65 84 65 74Z" fill={SHADE} stroke="none" />
        {/* the curled fingers and the thumb across them */}
        <path d="M58 48.6V58M64 50V60.4" fill="none" strokeWidth={2.2} />
        <path d="M30.6 66Q30.6 59.6 38 59.6H55Q61 59.6 61 65Q61 70.4 55 70.4H40Q36 70.4 34 73.4" fill={SKIN} />
        <path d="M54.2 62.4Q57.6 62.6 57.8 65.4" fill="none" stroke={SHADE} strokeWidth={1.8} />
        {/* the cuff */}
        <path d="M33 100V89Q33 85 37 85H63Q67 85 67 89V100Z" fill={P.saffron} />
        <path d="M33.6 91H66.4" fill="none" stroke={P.saffronDeep} strokeWidth={2.4} />
        <path d="M37.6 88.4H44" fill="none" stroke={P.saffronLit} strokeWidth={2.2} />
      </g>
    </svg>
  )
}
