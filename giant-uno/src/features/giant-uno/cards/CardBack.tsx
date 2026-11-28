import { cn } from '@/lib/utils'

/**
 * A card face down: white card stock round the wilds' black, a red disc tilted
 * on it with «وحدة!» in gold. Width from `className`.
 */
export function CardBack({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 150" aria-hidden className={cn('block aspect-2/3 shrink-0 select-none', className)}>
      <rect width="100" height="150" rx="11" className="fill-paper" />
      <rect x="5" y="5" width="90" height="140" rx="7" className="fill-suit-wild" />
      <g transform="translate(50 75) rotate(-14)">
        <circle r="34" className="fill-suit-red" stroke="var(--paper)" strokeWidth="3" />
        <text y="9" direction="rtl" textAnchor="middle" fontSize="27" strokeWidth="5" stroke="var(--ink)" strokeLinejoin="round" paintOrder="stroke" className="font-display fill-gold">
          وحدة!
        </text>
      </g>
    </svg>
  )
}
