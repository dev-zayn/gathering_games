import { cn } from '@/lib/utils'
import { circle, star } from '../geom'
import { P } from '../palette'
import { Relief } from '../Relief'
import { SILVER } from '../tones'

const DISC = circle(50, 50, 41)
const RIM = circle(50, 50, 31)
const STAMP = star(50, 50, 8, 21, 9)

/** Silver, the money: a struck silver piece, Ishtar's star stamped in it. */
export function Coin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <Relief figure={{ parts: [DISC] }} tone={SILVER} rim={2.6} edge={3} />
      <path d={RIM} fill="none" stroke={P.silverDeep} strokeWidth={3.4} />
      <path d={RIM} fill="none" stroke={P.white} strokeWidth={1.6} transform="translate(1.6 1.6)" strokeOpacity={0.8} />
      <path d={STAMP} fill={P.silverDeep} transform="translate(1.4 1.4)" fillOpacity={0.5} />
      <path d={STAMP} fill={P.silverDeep} />
      <path d="M22 38Q28 22 44 17" fill="none" stroke={P.white} strokeWidth={4.4} strokeLinecap="round" />
    </svg>
  )
}
