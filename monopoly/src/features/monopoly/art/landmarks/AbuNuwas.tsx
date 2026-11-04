import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

// A carp split down the back and staked open, head up, belly to the fire, as it
// is done on the riverbank: the tail fin spread below, the two eyes above.
const SKIN = 'M0 -26 C7 -26 13 -22 15 -15 L21 -12 L17 -6 C18 2 15 10 8 16 L3 21 L13 34 L4 31 L0 35 L-4 31 L-13 34 L-3 21 L-8 16 C-15 10 -18 2 -17 -6 L-21 -12 L-15 -15 C-13 -22 -7 -26 0 -26Z'
const FLESH = 'M0 -13 C7 -14 13 -11 13 -4 C14 3 11 10 5 14 L0 18 L-5 14 C-11 10 -14 3 -13 -4 C-13 -11 -7 -14 0 -13Z'
const SEAR = 'M-10 -7 L10 -7 M-11 -1 L11 -1 M-10 5 L10 5 M-7 11 L7 11'
const FISH = ['translate(19 40) rotate(-13)', 'translate(81 40) rotate(13)'] as const

export function AbuNuwas({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g fill="#d6cfc0" stroke="#2a1c10" strokeWidth="1.6">
        <circle className="lm-abuNuwas-smoke1" cx="50" cy="34" r="7.4" />
        <circle className="lm-abuNuwas-smoke2" cx="44" cy="19" r="6.4" />
        <circle className="lm-abuNuwas-smoke3" cx="54" cy="8" r="5.2" />
      </g>
      <g {...ink}>
        <path d="M2 92 Q50 84 98 92 L98 98 Q50 100 2 98Z" fill="#c9a36a" />
        {FISH.map((t) => (
          <g key={t} transform={t}>
            <path d="M0 -36 V58" stroke="#2a1c10" strokeWidth="5" />
            <path d="M0 -36 V58" stroke="#b08050" strokeWidth="2.4" />
            <path d={SKIN} fill="#7a4a24" />
            <path d="M-2 21 L-13 34 L-4 31 L0 35 L4 31 L13 34 L2 21Z" fill="#a8652e" strokeWidth="1.8" />
            <path d={FLESH} fill="#f0a23c" strokeWidth="1.6" />
            <path d="M-3 -13 C-9 -13 -13 -10 -13 -4 C-14 3 -11 9 -6 13 C-9 3 -9 -6 -3 -13Z" fill="#ffd27a" stroke="none" />
            <path d={SEAR} {...fine} stroke="#a8521f" strokeWidth="1.8" />
            <circle cx="-7" cy="-19" r="2.8" fill="#fff8e6" strokeWidth="1.3" />
            <circle cx="7" cy="-19" r="2.8" fill="#fff8e6" strokeWidth="1.3" />
            <circle cx="-7" cy="-19" r="1" fill="#2a1c10" stroke="none" />
            <circle cx="7" cy="-19" r="1" fill="#2a1c10" stroke="none" />
          </g>
        ))}
        <g className="lm-abuNuwas-flame-back">
          <path d="M34 86 C29 74 37 67 38 56 C43 59 45 50 50 40 C55 50 57 59 62 56 C63 67 71 74 66 86Z" fill="#d8342c" />
        </g>
        <g className="lm-abuNuwas-flame-mid">
          <path d="M38 86 C35 77 42 72 43 65 C46 67 48 60 50 54 C52 60 54 67 57 65 C58 72 65 77 62 86Z" fill="#f08a24" />
        </g>
        <g className="lm-abuNuwas-flame-core">
          <path d="M43 86 C41 80 46 76 50 67 C54 76 59 80 57 86Z" fill="#ffe27a" strokeWidth="1.8" />
        </g>
        <path d="M31 90 L69 83 M31 83 L69 90" stroke="#2a1c10" strokeWidth="7.4" />
        <path d="M31 90 L69 83 M31 83 L69 90" stroke="#6e4322" strokeWidth="4" />
      </g>
    </svg>
  )
}
