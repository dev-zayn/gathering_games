import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

const CLOUD = 'M-13 5C-18 -3 -9 -10 -4 -7C-1 -14 11 -13 12 -5C19 -4 18 8 11 8H-9C-11 8 -12 7 -13 5Z'
const SHADE = 'M-11 4C-6 6 6 6 13 3C13 6 12 8 11 8H-9C-10 8 -11 6 -11 4Z'

const PUFFS = [
  { at: 'translate(50 66) scale(1.5)', part: 'pr-dust-mid' },
  { at: 'translate(22 74)', part: 'pr-dust-left' },
  { at: 'translate(78 74)', part: 'pr-dust-right' },
  { at: 'translate(32 42) scale(0.85)', part: 'pr-dust-upleft' },
  { at: 'translate(68 44) scale(0.75)', part: 'pr-dust-upright' },
] as const

/** A puff of cartoon dust. It plays on mount: spreads, thins, gone (`pr-dust-*` in props.css). */
export function Dust({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art art-once', className)} style={style} aria-hidden>
      <g {...INK}>
        {PUFFS.map((p) => (
          <g key={p.part} transform={p.at}>
            <g className={cn('pr-dust', p.part)}>
              <path d={CLOUD} fill="#f3e7c9" />
              <path d={SHADE} fill="#d9c596" stroke="none" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  )
}
