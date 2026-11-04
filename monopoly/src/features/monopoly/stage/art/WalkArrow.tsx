import { cn } from '@/lib/utils'

/** The painted arrow on انطلق, pointing along the walk. */
export function WalkArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 40" className={cn('art', className)} aria-hidden>
      <path d="M38 3 4 20l34 17V27h44c8 0 14-3 14-7s-6-7-14-7H38z" fill="#c2281d" stroke="#2a1c10" strokeWidth="3" strokeLinejoin="round" />
      <path d="M36 12 14 20" stroke="#ff6a58" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}
