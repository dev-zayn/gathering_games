import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { place } from '../lib/css'
import { Act } from './Act'
import type { WordTone } from './Word'

/** A painted plate behind the word, to read over the busy board. */
const PLATES = {
  gold: 'gold-face text-gold-ink',
  crimson: 'crimson-face text-paper-lit',
  paper: 'paper-face text-paper-ink',
  jade: 'jade-face text-paper-lit',
} as const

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
  size?: string
  sub?: ReactNode
  tilt?: number
  plate?: keyof typeof PLATES
  children: ReactNode
}

/** A big shout across the screen: slams up with an overshoot, holds, drops a little as it goes. */
export function Poster({ x, y, ms, delay, tone = 'gold', size = 'text-64', sub, tilt = -3, plate, children }: Props) {
  const inAt = Math.min(0.3, 220 / ms)
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(x, y + 16, tilt - 6, 0.4) },
        { offset: inAt * 0.6, opacity: 1, transform: place(x, y - 4, tilt + 1, 1.16) },
        { offset: inAt, opacity: 1, transform: place(x, y, tilt, 1) },
        { offset: 0.86, opacity: 1, transform: place(x, y, tilt, 1.03) },
        { offset: 1, opacity: 0, transform: place(x, y + 6, tilt, 0.97) },
      ]}
      ms={ms}
      delay={delay}
      className="absolute start-0 top-0"
    >
      <div dir="rtl" className="flex flex-col items-center gap-1">
        {plate ? (
          <span className={cn('whitespace-nowrap rounded-card border-2 border-paper-ink px-6 pt-2 pb-4 font-decree leading-none shadow-court', PLATES[plate], size)}>{children}</span>
        ) : (
          <span className={cn('whitespace-nowrap font-decree leading-none text-outline', TONES[tone], size)}>{children}</span>
        )}
        {sub && <span className="whitespace-nowrap font-decree text-22 leading-none text-paper-lit text-outline">{sub}</span>}
      </div>
    </Act>
  )
}
