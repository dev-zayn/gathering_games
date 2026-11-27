import { cn } from '@/lib/utils'

interface Props {
  until: number
  now: number
  /** How long the wait was, for the ring's fill. */
  total: number
  className?: string
}

/** The wait's seconds left, in a saffron ring that empties; the last ten beat. */
export function Clock({ until, now, total, className }: Props) {
  if (until <= 0) return null
  const left = Math.max(0, until - now)
  const secs = Math.ceil(left / 1000)
  const share = total > 0 ? Math.min(1, left / total) : 0
  const last = secs <= 10
  const r = 15
  const inner = 2 * Math.PI * (r - 3.5)
  return (
    <span role="timer" aria-label={`باقي ${String(secs)} ثانية`} className={cn('relative grid size-11 shrink-0 place-items-center', last && left > 0 && 'animate-tick', className)}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="18" cy="18" r={r} className="fill-paper stroke-ink" strokeWidth="2.5" />
        <circle cx="18" cy="18" r={r - 3.5} fill="none" className={last ? 'stroke-pome' : 'stroke-saffron'} strokeWidth="5" strokeDasharray={`${String(inner * share)} ${String(inner)}`} strokeLinecap="round" />
      </svg>
      <span dir="ltr" className={cn('relative font-display text-14 leading-none', last ? 'text-pome-deep' : 'text-ink')}>
        {secs}
      </span>
    </span>
  )
}
