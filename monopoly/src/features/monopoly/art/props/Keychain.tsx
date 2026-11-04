import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

/** The jail's big key on its ring; it swings a little. */
export function Keychain({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the ring */}
        <circle cx={32} cy={24} r={16} fill="none" strokeWidth={9.5} />
        <circle cx={32} cy={24} r={16} fill="none" stroke="#c2ccd6" strokeWidth={4.5} />
        <path d="M21 14C25 10.5 30 9.5 35 11" fill="none" stroke="#fff4d9" strokeWidth={1.8} />
        <g className="pr-keychain-swing">
          <g transform="rotate(-32 40 38)">
            {/* the bow, with its hole */}
            <circle cx={40} cy={44} r={13} fill="none" strokeWidth={10.5} />
            <circle cx={40} cy={44} r={13} fill="none" stroke="#e3b23c" strokeWidth={5.5} />
            <path d="M30.5 39C33 35 37 33.5 41 34" fill="none" stroke="#ffe89a" strokeWidth={2} />
            {/* the shaft */}
            <path d="M36 57H44V96H36Z" fill="#e3b23c" />
            <path d="M41 58V95" fill="none" stroke="#8d6418" strokeWidth={2.5} />
            <path d="M34 60H46V65H34Z" fill="#ffd978" strokeWidth={2} />
            {/* the teeth */}
            <path d="M44 78H56V84H50V87H56V94H44Z" fill="#e3b23c" />
          </g>
        </g>
      </g>
    </svg>
  )
}
