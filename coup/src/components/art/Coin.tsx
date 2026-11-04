import { cn } from '@/lib/utils'

/** One of the treasury's coins: struck gold with a raised rim and the crown's point at its heart. */
export function Coin({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('relative inline-grid size-5 shrink-0 place-items-center rounded-full coin-face shadow-court', className)}>
      <span className="absolute inset-0.5 rounded-full border border-gold-deep/60" />
      <svg viewBox="0 0 12 12" className="size-1/2">
        <path d="M1 4 3.5 6.5 6 1.5 8.5 6.5 11 4 10 10H2Z" className="fill-gold-deep" />
      </svg>
    </span>
  )
}
