import type { AnimationEvent } from 'react'
import { cn } from '@/lib/utils'
import { Emblem } from '../components/Emblem'
import type { Box } from './plan'

interface Props {
  kind: 'slash' | 'hurt' | 'peek'
  at: Box
  delay: number
  onDone: () => void
}

/**
 * A mark laid over one seat: the assassin's blade drawn across it, the
 * red of a card lost, or the Inquisitor's eye looking in.
 */
export function SeatMark({ kind, at, delay, onDone }: Props) {
  const end = (e: AnimationEvent) => {
    if (e.target === e.currentTarget) onDone()
  }
  const box = { left: at.x, top: at.y, width: at.w, height: at.h }
  const wait = { animationDelay: `${String(delay)}ms` }
  if (kind === 'slash')
    return (
      <div className="absolute grid place-items-center" style={box}>
        <span
          onAnimationEnd={end}
          style={wait}
          className="block h-1.5 w-full origin-left animate-slash rounded-full bg-linear-to-r from-transparent via-crimson-lit to-ink shadow-court"
        />
      </div>
    )
  if (kind === 'peek')
    return (
      <div className="absolute grid place-items-center" style={box}>
        <span onAnimationEnd={end} style={wait} className="grid size-16 animate-stamp place-items-center rounded-full border-2 border-inquisitor bg-inquisitor-deep/90">
          <Emblem role="inquisitor" className="w-11" />
        </span>
      </div>
    )
  return <div onAnimationEnd={end} className={cn('absolute animate-hurt rounded-card bg-crimson/45 ring-2 ring-crimson-lit')} style={{ ...box, ...wait }} />
}
