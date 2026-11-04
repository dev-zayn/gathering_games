import { cn } from '@/lib/utils'
import { ink, type ArtProps } from './ink'

// The blue bead that keeps the evil eye off, with a question where its pupil was.
const DOTS = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2
  return { x: +(50 + 33.5 * Math.cos(a)).toFixed(1), y: +(56 + 33.5 * Math.sin(a)).toFixed(1) }
})

export function Chance({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <g className="lm-chance-bead">
          <path d="M50 2 V14" strokeWidth="3" />
          <circle cx="50" cy="56" r="41" fill="#2450c4" strokeWidth="2.6" />
          <path d="M16 46 A36 36 0 0 1 58 21 A42 42 0 0 0 16 46Z" fill="#6f9cf0" stroke="none" />
          <path d="M84 66 A36 36 0 0 1 42 91 A42 42 0 0 0 84 66Z" fill="#163285" stroke="none" />
          {DOTS.map((d) => <circle key={`${String(d.x)}-${String(d.y)}`} cx={d.x} cy={d.y} r="2.2" fill="#f4c92f" stroke="none" />)}
          <circle cx="50" cy="56" r="28" fill="#fff8e6" />
          <path d="M39 49 C38 33 63 32 63 48 C63 59 50 58 50 69" fill="none" stroke="#163285" strokeWidth="9" />
          <circle cx="50" cy="77" r="4.8" fill="#163285" stroke="none" />
          <path d="M43 7 H57 L59 16 Q50 20 41 16Z" fill="#f4c92f" />
        </g>
      </g>
    </svg>
  )
}
