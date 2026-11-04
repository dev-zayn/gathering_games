import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

const PILE = [
  { x: 28, y: 50 }, { x: 44, y: 44 }, { x: 60, y: 45 }, { x: 74, y: 51 },
  { x: 36, y: 54 }, { x: 52, y: 52 }, { x: 67, y: 55 },
] as const

export function Chest({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <g className="lm-chest-lid">
          <path d="M10 56 L10 28 Q10 10 28 10 L72 10 Q90 10 90 28 L90 56Z" fill="#8a5a34" />
          <path d="M18 56 L18 30 Q18 19 30 19 L70 19 Q82 19 82 30 L82 56Z" fill="#4a2f1a" />
          <rect x="21" y="10" width="7" height="9.5" fill="#f4c92f" strokeWidth="1.6" />
          <rect x="72" y="10" width="7" height="9.5" fill="#f4c92f" strokeWidth="1.6" />
        </g>
        <g transform="rotate(-16 30 34)">
          <rect x="18" y="22" width="24" height="30" rx="2" fill="#7fbf6a" />
          <circle cx="30" cy="34" r="6" fill="#d9f0c0" />
        </g>
        <g transform="rotate(14 70 32)">
          <rect x="58" y="20" width="24" height="32" rx="2" fill="#59c3a0" />
          <circle cx="70" cy="33" r="6" fill="#d6f4e4" />
        </g>
        <rect x="39" y="16" width="22" height="34" rx="2" fill="#e9d48a" />
        <circle cx="50" cy="29" r="6" fill="#fff6d0" />
        <path d="M14 62 C16 46 30 40 50 38 C70 40 84 46 86 62Z" fill="#e0a51e" />
        {PILE.map((c) => (
          <g key={c.x}>
            <circle cx={c.x} cy={c.y} r="7.5" fill="#f4c92f" />
            <circle cx={c.x} cy={c.y} r="4" {...fine} stroke="#a8700f" />
          </g>
        ))}
        <rect x="9" y="58" width="82" height="36" rx="4" fill="#a86c3c" />
        <path d="M9 72 H91 M9 83 H91" {...fine} stroke="#6e4322" />
        <path d="M12 90 H88 V92 Q88 93 86 93 H14 Q12 93 12 92Z" fill="#6e4322" stroke="none" />
        <rect x="20" y="58" width="11" height="36" fill="#f4c92f" />
        <rect x="69" y="58" width="11" height="36" fill="#f4c92f" />
        <path d="M23 60 V92 M72 60 V92" stroke="#ffe89a" strokeWidth="2.2" />
        <rect x="9" y="57" width="82" height="8" rx="3" fill="#f4c92f" />
        <rect x="41" y="60" width="18" height="20" rx="3" fill="#f4c92f" />
        <circle cx="50" cy="68" r="3" fill="#2a1c10" stroke="none" />
        <path d="M50 69 V75" strokeWidth="2.6" />
      </g>
    </svg>
  )
}
