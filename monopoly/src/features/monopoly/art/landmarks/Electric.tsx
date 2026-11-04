import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

// The neighbourhood's knot: everyone's line off the generator, all on one pole.
const WIRES = [
  'M0 22 C18 18 30 26 46 24 C60 22 72 34 62 42 C52 50 36 40 40 30 C44 20 66 18 100 14',
  'M0 44 C14 34 24 22 36 26 C52 32 40 52 28 44 C18 36 42 12 58 18 C74 24 58 44 48 40',
  'M100 34 C84 40 70 26 60 28 C44 32 30 30 34 42 C38 52 58 56 66 46 C72 38 62 24 50 30 C42 34 44 48 56 44',
  'M100 52 C88 54 78 46 70 44 C62 42 52 34 46 36 C34 40 22 56 0 60 M0 8 C14 12 30 8 42 18 C50 26 66 12 72 22 C76 30 70 40 58 36',
] as const

export function Electric({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <circle className="lm-electric-glow" cx="76" cy="75" r="20" fill="#ffe27a" opacity="0.65" />
      <g {...ink}>
        <path d="M24 96 Q50 88 76 96Z" fill="#b9a27a" />
        <path d="M42 4 H52 L54 94 H40Z" fill="#8a5a34" />
        <path d="M46 8 L45 92" stroke="#b08050" strokeWidth="2.4" />
        <rect x="20" y="9" width="54" height="7" rx="2" fill="#6e4322" />
        <path d="M26 9 V5 M40 9 V5 M56 9 V5 M68 9 V5" strokeWidth="3.4" stroke="#d6cfb8" />
        <rect x="34" y="60" width="26" height="20" rx="2" fill="#9aa4a8" />
        <rect x="39" y="65" width="16" height="7" rx="1" fill="#e6efe8" strokeWidth="1.4" />
        <path d="M47 65 L49 69" {...fine} stroke="#d8342c" />
        <path d="M40 60 C38 52 42 46 44 42 M54 60 C56 52 52 46 50 40" fill="none" />
      </g>
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        {WIRES.map((d, i) => (
          <path key={d} d={d} stroke={i === 1 ? '#c8342c' : i === 3 ? '#2450c4' : '#2a1c10'} strokeWidth="2.6" />
        ))}
      </g>
      <g {...ink}>
        <path d="M62 40 C72 44 78 50 76 60" fill="none" strokeWidth="2.6" />
        <rect x="71.5" y="59" width="9" height="7" rx="1" fill="#6b6b6b" />
        <path d="M71.5 66 C62 72 64 88 76 88 C88 88 90 72 80.5 66Z" fill="#ffe27a" />
        <path d="M68 76 C68 72 70 70 72 69" stroke="#fff8d8" strokeWidth="2.4" fill="none" />
        <path d="M72 80 L74.5 74 L76 79 L78 74 L80 80" {...fine} />
      </g>
    </svg>
  )
}
