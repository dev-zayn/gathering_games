import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

const GLASS = (
  <>
    <path d="M-12 -30C-12 -21 -6 -18 -6 -13C-6 -10 -10 -8 -10 -4C-10 -1 -7 0 -4 0H4C7 0 10 -1 10 -4C10 -8 6 -10 6 -13C6 -18 12 -21 12 -30Z" fill="#fff3d0" />
    <path d="M-10.5 -25C-9 -20 -5 -17 -5 -13C-5 -9.5 -8.5 -8 -8.5 -4C-8.5 -2 -6 -1.3 -4 -1.3H4C6 -1.3 8.5 -2 8.5 -4C8.5 -8 5 -9.5 5 -13C5 -17 9 -20 10.5 -25Z" fill="#c9791d" stroke="none" />
    <path d="M1 -25H10.5C9 -20 5 -17 5 -13C5 -9.5 8.5 -8 8.5 -4C8.5 -3 7.5 -2 5 -1.5C6 -6 2 -9 2 -13C2 -17 3 -21 1 -25Z" fill="#a35c10" stroke="none" />
    <path d="M-12 -30C-12 -21 -6 -18 -6 -13C-6 -10 -10 -8 -10 -4C-10 -1 -7 0 -4 0H4C7 0 10 -1 10 -4C10 -8 6 -10 6 -13C6 -18 12 -21 12 -30Z" fill="none" />
    <ellipse cx={0} cy={-30} rx={12} ry={2.6} fill="#fff9e8" strokeWidth={2} />
  </>
)

/** A little brass tray with two istikans, for the bank's charm and the lobby. */
export function TeaTray({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the steam */}
        <g className="pr-tea-steam" fill="none">
          <path d="M30 34C26 30 34 26 30 20" strokeWidth={6} />
          <path d="M30 34C26 30 34 26 30 20" stroke="#fff4d9" strokeWidth={2.6} />
        </g>
        <g className="pr-tea-steam pr-tea-steam-late" fill="none">
          <path d="M70 30C66 26 74 22 70 16" strokeWidth={6} />
          <path d="M70 30C66 26 74 22 70 16" stroke="#fff4d9" strokeWidth={2.6} />
        </g>
        {/* the tray */}
        <path d="M5 74C8 86 26 90 50 90C74 90 92 86 95 74Z" fill="#8d6418" />
        <ellipse cx={50} cy={74} rx={45} ry={13} fill="#e3b23c" />
        <ellipse cx={50} cy={73} rx={37} ry={9} fill="#f5cf5e" strokeWidth={2} />
        <path d="M19 71C28 67 42 65.5 54 66" fill="none" stroke="#ffe89a" strokeWidth={2.5} />
        {/* the two glasses, each on its little shadow */}
        <ellipse cx={30} cy={74.5} rx={14} ry={3.2} fill="#b98820" stroke="none" />
        <ellipse cx={70} cy={72.5} rx={14} ry={3.2} fill="#b98820" stroke="none" />
        <g transform="translate(70 72)">{GLASS}</g>
        <g transform="translate(30 74)">{GLASS}</g>
      </g>
    </svg>
  )
}
