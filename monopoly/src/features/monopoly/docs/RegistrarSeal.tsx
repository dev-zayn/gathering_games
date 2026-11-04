import { cn } from '@/lib/utils'

/** The registrar's small red seal at a deed's foot: a ring of ticks and a palm. */
export function RegistrarSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn('art', className)} aria-hidden fill="none" stroke="#c2281d" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="24" r="21.5" strokeWidth="2" />
      <circle cx="24" cy="24" r="17.5" strokeWidth="0.8" />
      <circle cx="24" cy="24" r="19.5" strokeWidth="2" strokeDasharray="0.4 3.3" />
      <path d="M24 37c-.6-6-.2-11 1-16" strokeWidth="2.2" />
      <path d="M25 21c-4-3-8-3-10 0M25 21c-3-.6-6 1-7 5M25 21c.6-3-.6-6-3-8M25 21c3-3 7-3 9 0M25 21c3-.4 5 2 6 5" strokeWidth="1.8" />
      <path d="M15 37h18" strokeWidth="1.6" />
    </svg>
  )
}
