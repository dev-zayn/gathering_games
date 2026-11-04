import { m, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

/** Short enough to be worth drawing: the clock appears for its last stretch. */
const SHORT_MS = 15_000

interface Props {
  until: number
  now: number
  className?: string
}

/** Round the current player's token: a gold ring that turns, and a thin ring burning down when the clock is short. */
export function TurnRing({ until, now, className }: Props) {
  const still = useReducedMotion()
  const left = until - now
  const short = left > 0 && left < SHORT_MS
  return (
    <span aria-hidden className={cn('pointer-events-none absolute -inset-0.5', className)}>
      <m.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full fill-none stroke-gold-lit"
        animate={still ? undefined : { rotate: 360 }}
        transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
      >
        <circle cx="50" cy="50" r="46" strokeWidth="6" strokeLinecap="round" strokeDasharray="18 11" />
      </m.svg>
      {short && (
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90 fill-none">
          <circle
            cx="50"
            cy="50"
            r="46"
            pathLength={1}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="1"
            className={cn('transition-[stroke-dashoffset] duration-300 ease-linear', left < 5000 ? 'stroke-crimson-lit' : 'stroke-paper-lit')}
            style={{ strokeDashoffset: 1 - left / SHORT_MS }}
          />
        </svg>
      )}
    </span>
  )
}
