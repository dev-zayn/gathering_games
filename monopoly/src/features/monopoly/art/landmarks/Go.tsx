import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

// A twelve-pointed burst behind the arrow.
const BURST = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2
  const r = i % 2 ? 31 : 47
  return [(54 + r * Math.cos(a)).toFixed(1), (50 + r * Math.sin(a)).toFixed(1)].join(',')
}).join(' ')

const COINS = [
  { x: 82, y: 17, r: 11 },
  { x: 91, y: 80, r: 8 },
  { x: 62, y: 85, r: 10 },
  { x: 58, y: 13, r: 7 },
] as const

export function Go({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <polygon points={BURST} fill="#d8342c" />
        {COINS.map((c) => (
          <g key={c.x}>
            <circle cx={c.x} cy={c.y} r={c.r} fill="#f4c92f" />
            <circle cx={c.x} cy={c.y} r={c.r * 0.58} {...fine} stroke="#a8700f" />
            <path d={`M${String(c.x)} ${String(c.y - c.r * 0.3)}v${String(c.r * 0.6)}`} stroke="#a8700f" strokeWidth="1.4" />
          </g>
        ))}
        <g className="lm-go-arrow">
          <path d="M5 50 L39 15 Q42 12 44 16 L44 32 L88 32 Q93 32 93 37 L93 63 Q93 68 88 68 L44 68 L44 84 Q42 88 39 85Z" fill="#f4c92f" strokeWidth="2.6" />
          <path d="M12 50 L40 21 L40 36 L89 36 L89 44 L34 44 L26 50Z" fill="#ffe89a" stroke="none" />
          <path d="M26 66 L40 80 L40 64 L89 64 L89 56 L34 56 L18 58Z" fill="#d9981c" stroke="none" />
          <path d="M60 41 L52 50 L60 59 M74 41 L66 50 L74 59" fill="none" stroke="#a8700f" strokeWidth="3.4" />
        </g>
      </g>
    </svg>
  )
}
