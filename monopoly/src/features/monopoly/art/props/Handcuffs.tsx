import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

const LEFT_RING = 'M25 41C14 41 9 51 9 60C9 71 15 79 25 79C35 79 41 71 41 60C41 51 36 41 25 41Z'
const RIGHT_RING = 'M75 41C64 41 59 51 59 60C59 71 65 79 75 79C85 79 91 71 91 60C91 51 86 41 75 41Z'

/** A pair of steel handcuffs joined by a short chain. */
export function Handcuffs({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the chain */}
        <ellipse cx={39} cy={29} rx={7} ry={4.5} fill="none" strokeWidth={6} />
        <ellipse cx={39} cy={29} rx={7} ry={4.5} fill="none" stroke="#c2ccd6" strokeWidth={2.4} />
        <ellipse cx={61} cy={29} rx={7} ry={4.5} fill="none" strokeWidth={6} />
        <ellipse cx={61} cy={29} rx={7} ry={4.5} fill="none" stroke="#c2ccd6" strokeWidth={2.4} />
        <ellipse cx={50} cy={29} rx={6.5} ry={3.6} fill="none" strokeWidth={6} />
        <ellipse cx={50} cy={29} rx={6.5} ry={3.6} fill="none" stroke="#e8edf2" strokeWidth={2.4} />
        {/* the swivels */}
        <path d="M27 28H37V44H27Z" fill="#aeb8c4" transform="rotate(14 32 36)" />
        <path d="M63 28H73V44H63Z" fill="#aeb8c4" transform="rotate(-14 68 36)" />
        {/* the two cuffs */}
        <path d={LEFT_RING} fill="none" strokeWidth={12} />
        <path d={LEFT_RING} fill="none" stroke="#8d9aa8" strokeWidth={7} />
        <path d="M12.5 55C14 48 19 43 25 43" fill="none" stroke="#e8edf2" strokeWidth={2.6} />
        <path d={RIGHT_RING} fill="none" strokeWidth={12} />
        <path d={RIGHT_RING} fill="none" stroke="#8d9aa8" strokeWidth={7} />
        <path d="M62.5 55C64 48 69 43 75 43" fill="none" stroke="#e8edf2" strokeWidth={2.6} />
        {/* the locks */}
        <path d="M16 71H34V85Q34 88 31 88H19Q16 88 16 85Z" fill="#5c6875" />
        <circle cx={25} cy={79} r={2.8} fill="#2a1c10" stroke="none" />
        <path d="M66 71H84V85Q84 88 81 88H69Q66 88 66 85Z" fill="#5c6875" />
        <circle cx={75} cy={79} r={2.8} fill="#2a1c10" stroke="none" />
      </g>
    </svg>
  )
}
