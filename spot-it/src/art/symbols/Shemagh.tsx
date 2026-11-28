import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { INK, P, str } from '../ink'

// The scarf folded corner to corner: a triangle from (12,24)–(88,24) down to
// (50,80). Its red checks run along the cloth's own edges, so each line starts
// on the fold and ends on the opposite edge; the fringe hangs off both edges.
const CLOTH = 'M12 24H88L52 78Q50 81 48 78Z'
const ONE = (n: number) => Math.round(n * 10) / 10
const CHECKS = [22, 36, 50, 64, 78]
  .flatMap((x) => {
    const a = (88 - x) / 76
    const b = (x - 12) / 76
    return [str`M${x} 24L${ONE(x + 38 * a)} ${ONE(24 + 56 * a)}`, str`M${x} 24L${ONE(x - 38 * b)} ${ONE(24 + 56 * b)}`]
  })
  .join('')
const FRINGE = [0.18, 0.36, 0.54, 0.72]
  .flatMap((t) => {
    const y = ONE(24 + 56 * t + 2)
    return [str`M${ONE(12 + 38 * t - 1)} ${y}l-5 6`, str`M${ONE(88 - 38 * t + 1)} ${y}l5 6`]
  })
  .join('')
const FOLD = 'M9 25Q9 19 15 19H85Q91 19 91 25Q91 30 85 30H15Q9 30 9 25Z'

/** يشماغ: the red-and-white checked headscarf, folded into a fringed triangle. */
export function Shemagh({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={FRINGE} fill="none" strokeWidth={3.4} />
        <path d="M50 79L46 90M50 79L54 90M50 79V91" fill="none" strokeWidth={3.4} />
        <path d={CLOTH} fill={P.white} />
        <path d={CHECKS} fill="none" stroke={P.sumac} strokeWidth={4.4} strokeLinecap="butt" />
        <path d={CLOTH} fill="none" />
        <path d={FOLD} fill={P.white} />
        <path d="M14 24.5H86" fill="none" stroke={P.sumac} strokeWidth={4} />
      </g>
    </svg>
  )
}
