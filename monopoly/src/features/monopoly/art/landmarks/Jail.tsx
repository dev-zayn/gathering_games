import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

const COURSES = [30, 38, 46, 54, 62, 70, 78, 86] as const

export function Jail({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <rect x="5" y="22" width="90" height="74" rx="3" fill="#b96a3e" />
        <path d="M6 88 H94 V93 Q94 95 92 95 H8 Q6 95 6 93Z" fill="#8a4a28" stroke="none" />
        {COURSES.map((y) => (
          <path key={y} d={`M6 ${String(y)} H94`} {...fine} stroke="#7a4021" />
        ))}
        <path d="M14 22v8M34 22v8M66 22v8M86 22v8M12 38v8M12 54v8M12 70v8M16 30v8M88 38v8M84 54v8M88 70v8M84 30v8M24 78v8M42 86v9M58 86v9M78 86v9" {...fine} stroke="#7a4021" />
        <rect x="21" y="30" width="58" height="52" rx="4" fill="#33231a" />
        <path d="M30 82 C30 70 38 68 50 68 C62 68 70 70 70 82Z" fill="#f3e6c6" />
        <path d="M33 74 H67 M31 79 H69" stroke="#2a1c10" strokeWidth="2.6" />
        <g className="lm-jail-head">
          <circle cx="50" cy="55" r="13" fill="#e8b98a" />
          <path d="M40 53 L46 49 M60 53 L54 49" strokeWidth="2.4" />
          <circle cx="44.5" cy="55.5" r="1.7" fill="#2a1c10" stroke="none" />
          <circle cx="55.5" cy="55.5" r="1.7" fill="#2a1c10" stroke="none" />
          <path d="M44.5 64 Q50 59 55.5 64" fill="none" />
          <path d="M44.5 58.5 q2.6 3.6 0 5.6 q-2.6 -2 0 -5.6Z" fill="#59c3e8" strokeWidth="1" />
        </g>
        <path d="M30 31 V81 M40 31 V81 M60 31 V81 M70 31 V81" stroke="#2a1c10" strokeWidth="5.4" />
        <path d="M30 31 V81 M40 31 V81 M60 31 V81 M70 31 V81" stroke="#b9c2c4" strokeWidth="2.6" />
        <rect x="21" y="30" width="58" height="52" rx="4" fill="none" strokeWidth="3" />
        <path d="M25 26 C22 3 78 3 75 26Z" fill="#1a3a96" />
        <path d="M31 12 C40 7 60 7 69 12 C60 10 40 10 31 12Z" fill="#4a78e0" stroke="none" />
        <rect x="24" y="22" width="52" height="8" rx="2" fill="#10276b" />
        <path d="M27 30 Q50 42 73 30Z" fill="#2a1c10" />
        <path d="M50 11 L54 15 L52 21 H48 L46 15Z" fill="#f4c92f" />
      </g>
    </svg>
  )
}
