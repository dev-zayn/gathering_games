import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

// The mudhif's front: bent reed ribs, a row of woven lattice over the door, and
// the two fat bundles of reed that stand at its corners.
const TIES = [26, 38, 50, 62] as const
const RIBS = 'M36 34 V50 M44 26 V50 M50 25 V50 M56 26 V50 M64 34 V50'
const WEAVE = 'M31 62 L36 54 L41 62 M59 62 L64 54 L69 62 M31 54 L36 62 L41 54 M59 54 L64 62 L69 54'

export function Marshes({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M1 72 C20 67 80 67 99 72 L99 92 C80 99 20 99 1 92Z" fill="#59c3e8" />
        <path d="M1 86 C20 94 80 94 99 86 L99 92 C80 99 20 99 1 92Z" fill="#2f96c4" stroke="none" />
        <path d="M1 72 C20 67 80 67 99 72 L99 92 C80 99 20 99 1 92Z" fill="none" />

        <path d="M14 77 C10 34 28 7 50 7 C72 7 90 34 86 77Z" fill="#e4c47c" />
        <path d="M24 77 C22 42 34 19 50 19 C66 19 78 42 76 77Z" fill="#f0dca4" />
        <path d={RIBS} {...fine} stroke="#a07c3c" />
        <path d={WEAVE} {...fine} stroke="#8a6a34" />
        <path d="M27 53 H73 M26 63 H74" {...fine} stroke="#8a6a34" />
        <path d="M14 77 C10 34 28 7 50 7 C72 7 90 34 86 77Z" fill="none" />
        <path d="M24 77 C22 42 34 19 50 19 C66 19 78 42 76 77Z" fill="none" strokeWidth="1.8" />
        <path d="M41 77 C41 60 44 53 50 53 C56 53 59 60 59 77Z" fill="#33231a" />

        <path d="M15 79 C11 56 12 34 17 18 C18 13 24 13 25 18 C28 34 28 56 28 79Z" fill="#d9b060" />
        <path d="M85 79 C89 56 88 34 83 18 C82 13 76 13 75 18 C72 34 72 56 72 79Z" fill="#d9b060" />
        {TIES.map((y) => (
          <path key={y} d={`M14 ${String(y)} H27.5 M72.5 ${String(y)} H86`} stroke="#8a5a34" strokeWidth="2.8" strokeLinecap="butt" />
        ))}
        <path d="M15 79 C11 56 12 34 17 18 C18 13 24 13 25 18 C28 34 28 56 28 79Z M85 79 C89 56 88 34 83 18 C82 13 76 13 75 18 C72 34 72 56 72 79Z" fill="none" />

        <path d="M36 87 C46 93 70 93 83 83 C83 90 76 96 62 96 H48 C42 96 37 92 36 87Z" fill="#33231a" />

        <g className="lm-marshes-reeds-a">
          <path d="M8 94 C7 74 5 58 9 38 M14 94 C14 78 13 64 16 50 M3 94 C3 80 1 70 2 58" fill="none" stroke="#2a1c10" strokeWidth="4.4" />
          <path d="M8 94 C7 74 5 58 9 38 M14 94 C14 78 13 64 16 50 M3 94 C3 80 1 70 2 58" fill="none" stroke="#6cb04a" strokeWidth="2" />
          <rect x="6.4" y="28" width="5.2" height="13" rx="2.6" fill="#8a5a34" />
        </g>
        <g className="lm-marshes-reeds-b">
          <path d="M92 94 C93 74 95 58 91 38 M86 94 C86 78 87 64 84 50 M97 94 C97 80 99 70 98 58" fill="none" stroke="#2a1c10" strokeWidth="4.4" />
          <path d="M92 94 C93 74 95 58 91 38 M86 94 C86 78 87 64 84 50 M97 94 C97 80 99 70 98 58" fill="none" stroke="#6cb04a" strokeWidth="2" />
          <rect x="88.4" y="28" width="5.2" height="13" rx="2.6" fill="#8a5a34" />
        </g>
      </g>
      <g fill="none" stroke="#e8fbff" strokeWidth="2.2" strokeLinecap="round">
        <path className="lm-marshes-ripple" d="M20 86 q4 -3 8 0 q4 3 8 0" />
        <path className="lm-marshes-ripple2" d="M60 78 q3 -2.2 6 0 q3 2.2 6 0" />
      </g>
    </svg>
  )
}
