import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from '../ink'

const CARD = 'M16 6H84Q92 6 92 14V126Q92 134 84 134H16Q8 134 8 126V14Q8 6 16 6Z'
const FLAP = 'M8 14Q8 6 16 6H84Q92 6 92 14L56 78Q50 86 44 78Z'
const SEAL =
  'M50 63.4C53.6 63 55.4 65.4 58.6 65.6C61.4 66.6 61.6 69.6 63.6 72C65.6 75.4 63.8 77.6 64 80.6C64.4 84 61.6 85.4 60.6 88.4C61 91.4 59.4 93.8 57.6 92.6C55.2 94.6 52.4 94.2 50 95.6C47.4 94.4 44.6 95.6 42.6 93.4C39.6 93 38.6 90.4 37.4 87.6C35.4 85 36.2 82.4 35.8 79.6C35.2 76.4 37.4 74.4 38.4 71.6C39.6 68.6 42.6 67.4 44.8 65.6C46.6 64.2 48 63.6 50 63.4Z'
const QUESTION = 'M45 76Q45 71 50.4 71Q55.6 71 55.6 75.6Q55.6 78.8 51.6 80.2Q50.4 80.8 50.4 83.4M50.4 88.6h0.01'

/** The back of the secret card: a cream paper note folded shut under a pomegranate
 *  wax seal stamped with a "?". */
export function NoteBack({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 140" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={CARD} fill={P.paperDeep} />
        <path d="M8 130L44 90M92 130L56 90" fill="none" stroke={P.floorDeep} strokeWidth={2.4} />
        <path d="M17 120V20M83 120V20" fill="none" stroke={P.indigo} strokeOpacity={0.35} strokeWidth={1.8} strokeDasharray="0.01 5" />
        <path d={FLAP} fill={P.paper} />
        <path d="M18 12H82L52 66" fill="none" stroke={P.white} strokeWidth={2.4} />
        <g transform="translate(50 80) scale(1.3) translate(-50 -80)">
        <path d={SEAL} fill={P.pomeDeep} transform="translate(0 2.4)" />
        <path d={SEAL} fill={P.pome} />
        <path d="M50 70.4C56 70.4 59.4 74.6 59.4 79.6C59.4 85 55.4 89 50 89C44.6 89 40.6 85 40.6 79.6C40.6 74.6 44 70.4 50 70.4Z" fill="none" stroke={P.pomeDeep} strokeWidth={1.8} />
        <path d={QUESTION} fill="none" stroke={P.pomeDeep} strokeWidth={4} transform="translate(0.6 1)" />
        <path d={QUESTION} fill="none" stroke={P.paper} strokeWidth={3.6} />
        <path d="M41 70.4Q43.6 67 47 66.2" fill="none" stroke={P.pomeLit} strokeWidth={2.4} />
        </g>
      </g>
    </svg>
  )
}
