import { cn } from '@/lib/utils'
import { ink, type ArtProps } from './ink'

const BEADS = Array.from({ length: 15 }, (_, i) => {
  const a = Math.PI * (1.5 + (i + 1) * (2 / 16))
  return { x: +(50 + 34 * Math.cos(a)).toFixed(1), y: +(33 + 27 * Math.sin(a)).toFixed(1) }
})

export function LuxuryTax({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M7 68 C14 54 86 54 93 68 C98 76 96 88 90 92 C70 98 30 98 10 92 C4 88 2 76 7 68Z" fill="#c0272d" />
        <path d="M14 66 C26 58 74 58 86 66 C72 62 28 62 14 66Z" fill="#e8605a" stroke="none" />
        <path d="M10 90 C30 95 70 95 90 90 C92 86 94 82 94 78 C80 88 20 88 6 78 C6 82 8 88 10 90Z" fill="#8e1a22" stroke="none" />
        <path d="M6 64 l-2 -6 M6 64 l4 -5 M94 64 l2 -6 M94 64 l-4 -5 M9 94 l-5 3 M9 94 l1 5 M91 94 l5 3 M91 94 l-1 5" stroke="#f4c92f" strokeWidth="3" />
        <ellipse cx="50" cy="33" rx="34" ry="27" fill="none" stroke="#a8700f" strokeWidth="2" />
        {BEADS.map((b) => (
          <g key={`${String(b.x)}-${String(b.y)}`}>
            <circle cx={b.x} cy={b.y} r="5.6" fill="#f4c92f" strokeWidth="1.8" />
            <circle cx={b.x - 1.5} cy={b.y - 1.5} r="1.5" fill="#fff4c0" stroke="none" />
          </g>
        ))}
        <path d="M50 54 C60 58 62 66 50 78 C38 66 40 58 50 54Z" fill="#f4c92f" />
        <path d="M50 59 C55 61 56 66 50 72 C44 66 45 61 50 59Z" fill="#2fc4b2" strokeWidth="1.6" />
        <circle cx="50" cy="51" r="6" fill="#f4c92f" />
        <ellipse cx="78" cy="76" rx="11" ry="8" fill="none" stroke="#2a1c10" strokeWidth="6.4" />
        <ellipse cx="78" cy="76" rx="11" ry="8" fill="none" stroke="#f4c92f" strokeWidth="3.4" />
        <path d="M71 62 L74 57 H82 L85 62 L78 70Z" fill="#b8ecf4" />
        <path d="M74 57 L76 62 L78 70 L80 62 L82 57 M71 62 H85" stroke="#2a1c10" strokeWidth="1.2" fill="none" />
        <ellipse cx="22" cy="74" rx="11" ry="8" fill="none" stroke="#2a1c10" strokeWidth="6.4" />
        <ellipse cx="22" cy="74" rx="11" ry="8" fill="none" stroke="#f4c92f" strokeWidth="3.4" />
        <circle cx="22" cy="65" r="4.5" fill="#d8342c" />
      </g>
      <g fill="#fff8d8" stroke="#2a1c10" strokeWidth="1.3" strokeLinejoin="round">
        <path className="lm-luxuryTax-spark1" d="M50 17 L52.5 28 L63 31 L52.5 34 L50 45 L47.5 34 L37 31 L47.5 28Z" />
        <path className="lm-luxuryTax-spark2" d="M90 44 L91.4 49.6 L97 51 L91.4 52.4 L90 58 L88.6 52.4 L83 51 L88.6 49.6Z" />
        <path className="lm-luxuryTax-spark3" d="M9 40 L10.4 45.6 L16 47 L10.4 48.4 L9 54 L7.6 48.4 L2 47 L7.6 45.6Z" />
      </g>
    </svg>
  )
}
