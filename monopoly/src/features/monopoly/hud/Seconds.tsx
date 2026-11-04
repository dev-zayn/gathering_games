import { cn } from '@/lib/utils'

/** The clock as a plain count: seconds left in Lalezar, red for the last five. */
export function Seconds({ until, now, className }: { until: number; now: number; className?: string }) {
  const left = Math.max(0, Math.ceil((until - now) / 1000))
  return (
    <span role="timer" aria-label={`${String(left)} ثانية`} dir="ltr" className={cn('font-decree tabular-nums', left <= 5 ? 'text-crimson-lit' : 'text-ink-soft', className)}>
      {left}
    </span>
  )
}
