import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

const RED = 'M50 26C32 26 22 40 22 66H50Z'
const BLUE = 'M50 26C68 26 78 40 78 66H50Z'

/** A police roof light, red and blue, taking turns. */
export function PoliceLight({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the rays, each side's on its turn */}
        <g className="pr-police-red">
          <path d="M18 34L9 27M12 52L2 50M32 18L27 8" fill="none" stroke="#ff6a58" strokeWidth={4.5} />
        </g>
        <g className="pr-police-blue">
          <path d="M82 34L91 27M88 52L98 50M68 18L73 8" fill="none" stroke="#7fb2ff" strokeWidth={4.5} />
        </g>
        {/* the dome, dark */}
        <path d={RED} fill="#8a1d16" />
        <path d={BLUE} fill="#1d3b8a" />
        {/* and lit */}
        <path className="pr-police-red" d={RED} fill="#ff4a3a" />
        <path className="pr-police-blue" d={BLUE} fill="#4a8cff" />
        <path d="M32 58C32 46 36 38 44 34" fill="none" stroke="#fff4d9" strokeWidth={3} opacity={0.7} />
        <path d="M60 36C65 40 68 46 69 52" fill="none" stroke="#fff4d9" strokeWidth={3} opacity={0.7} />
        <path d="M50 26V66" fill="none" />
        {/* the base */}
        <path d="M14 66H86V76Q86 80 82 80H18Q14 80 14 76Z" fill="#33261a" />
        <path d="M20 71H80" fill="none" stroke="#8d9aa8" strokeWidth={2.5} />
        <path d="M24 80H34V88H24ZM66 80H76V88H66Z" fill="#4a5360" />
      </g>
    </svg>
  )
}
