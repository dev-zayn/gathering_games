import { cn } from '@/lib/utils'

/** A black iron street lamp, Rasheed Street's; `lit` warms its globe. */
export function StreetLamp({ lit, className }: { lit: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 40 100" className={cn('art', className)} aria-hidden>
      <g stroke="#2a1c10" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 96h12l-2-8h-8z" fill="#2c3550" />
        <path d="M20 88V30" fill="none" strokeWidth="5" />
        <path d="M20 88V30" fill="none" stroke="#2c3550" strokeWidth="2.5" />
        <path d="M10 30h20" fill="none" />
        <circle cx="20" cy="17" r="12" fill={lit ? '#ffd978' : '#efe6cc'} />
        <path d="M14 12a8 8 0 0 1 6-3" fill="none" stroke="#fff4d9" />
        <path d="M14 4h12" fill="none" />
      </g>
    </svg>
  )
}
