import { cn } from '@/lib/utils'

/** The regime's crown: five points over a band, in gold. The crest on the cards' backs and the winner's head. */
export function Crown({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 48" className={cn('shrink-0', className)}>
      <path d="M4 14 18 26 32 4 46 26 60 14 54 40H10Z" className="fill-gold" />
      <path d="M10 40h44v6H10Z" className="fill-gold-deep" />
      <path d="M18 26 32 4 46 26 32 20Z" className="fill-gold-lit" />
      <circle cx="4" cy="12" r="4" className="fill-gold-lit" />
      <circle cx="32" cy="4" r="4" className="fill-gold-lit" />
      <circle cx="60" cy="12" r="4" className="fill-gold-lit" />
      <circle cx="32" cy="33" r="3.5" className="fill-crimson" />
      <circle cx="19" cy="34" r="2.2" className="fill-crimson-deep" />
      <circle cx="45" cy="34" r="2.2" className="fill-crimson-deep" />
    </svg>
  )
}
