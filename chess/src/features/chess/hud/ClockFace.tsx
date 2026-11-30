import { useEffect, useRef } from 'react'
import { tick } from '@/lib/sound'
import { cn } from '@/lib/utils'

interface Props {
  ms: number
  running: boolean
  /** This phone's own clock: it ticks aloud in its last ten seconds. */
  mine: boolean
}

/** mm:ss, and seconds with tenths under twenty. */
function read(ms: number): string {
  const t = Math.max(0, ms)
  if (t < 20_000) return (Math.floor(t / 100) / 10).toFixed(1)
  const s = Math.ceil(t / 1000)
  return `${String(Math.floor(s / 60))}:${String(s % 60).padStart(2, '0')}`
}

/** One side's clock: a brass case lit while it counts, red in its last seconds. */
export function ClockFace({ ms, running, mine }: Props) {
  const low = ms < 20_000
  const second = Math.ceil(ms / 1000)
  const last = useRef(second)
  useEffect(() => {
    if (mine && running && second < last.current && second <= 10 && second > 0) tick()
    last.current = second
  }, [second, mine, running])
  return (
    <span
      dir="ltr"
      role="timer"
      aria-label={read(ms)}
      className={cn(
        'min-w-19 rounded-control border-2 px-2 py-0.5 text-center font-decree text-22 leading-tight tabular-nums transition-colors',
        running ? (low ? 'animate-urgent border-crimson-deep crimson-face text-white' : 'border-gold-deep gold-face text-gold-ink shadow-key') : 'border-hairline-strong bg-velvet-deep text-ink-faint',
      )}
    >
      {read(ms)}
    </span>
  )
}
