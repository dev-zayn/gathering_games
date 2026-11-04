import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Act } from './Act'
import { lifeOfWord } from '../lib/frames'
import { screenSize } from '../lib/places'

export type WordTone = 'gold' | 'crimson' | 'paper' | 'jade'

const TONES: Readonly<Record<WordTone, string>> = {
  gold: 'text-gold-lit',
  crimson: 'text-crimson-lit',
  paper: 'text-paper-lit',
  jade: 'text-jade',
}

interface Props {
  x: number
  y: number
  ms: number
  delay?: number
  tone?: WordTone
  /** A `text-*` token. */
  size?: string
  rise?: number
  tilt?: number
  /** A signed figure: an LTR island, or «+3» reads «3+». */
  ltr?: boolean
  /** On a little dark slip, to read over the board. */
  slip?: boolean
  children: ReactNode
}

/** A poster-painted word off the table: springs up, holds, floats away. */
export function Word({ x, y, ms, delay, tone = 'gold', size = 'text-28', rise = 36, tilt = 0, ltr = false, slip = false, children }: Props) {
  // A word over a space on the board's edge stays on the screen.
  const margin = typeof children === 'string' ? children.length * 6.5 + 12 : 50
  const cx = Math.max(margin, Math.min(screenSize().w - margin, x))
  return (
    <Act kf={lifeOfWord(cx, y, rise, tilt)} ms={ms} delay={delay} className="absolute start-0 top-0">
      <span dir={ltr ? 'ltr' : 'rtl'} className={cn('block whitespace-nowrap font-decree leading-none', slip ? 'rounded-control bg-velvet-deep px-2.5 pt-0.5 pb-1.5 shadow-court' : 'text-outline', TONES[tone], size)}>
        {children}
      </span>
    </Act>
  )
}
