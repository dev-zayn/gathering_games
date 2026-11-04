import type { AnimationEvent } from 'react'
import { cn } from '@/lib/utils'
import type { Box } from './plan'

type Props =
  | { kind: 'flash'; tone: 'crimson' | 'gold'; delay: number; onDone: () => void }
  | { kind: 'float'; at: Box; text: string; gain: boolean; delay: number; onDone: () => void }

/** Light over the table: the hall flashing red for a coup or gold for a crown, or «+3» rising off a purse. */
export function Glow(props: Props) {
  const end = (e: AnimationEvent) => {
    if (e.target === e.currentTarget) props.onDone()
  }
  const wait = { animationDelay: `${String(props.delay)}ms` }
  if (props.kind === 'flash')
    return (
      <div
        onAnimationEnd={end}
        style={wait}
        className={cn(
          'absolute inset-0 animate-flash',
          props.tone === 'crimson' ? 'bg-radial from-crimson/10 to-crimson/55' : 'bg-radial from-gold-lit/30 to-transparent',
        )}
      />
    )
  return (
    <span
      onAnimationEnd={end}
      className={cn('absolute -translate-x-1/2 animate-float-up font-decree text-22 font-bold drop-shadow-lg', props.gain ? 'text-gold-lit' : 'text-crimson-lit')}
      style={{ ...wait, left: props.at.x + props.at.w / 2, top: props.at.y + props.at.h / 2 - 24 }}
    >
      {props.text}
    </span>
  )
}
