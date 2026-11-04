import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

const LEFT = [
  { x: 4, y: 72, w: 30, c: '#d8342c' },
  { x: 7, y: 64, w: 26, c: '#2450c4' },
  { x: 3, y: 56, w: 28, c: '#f4c92f' },
  { x: 8, y: 48, w: 24, c: '#1f9d55' },
  { x: 6, y: 40, w: 22, c: '#e0559a' },
] as const
const RIGHT = [
  { x: 66, y: 72, w: 30, c: '#1f9d55' },
  { x: 68, y: 64, w: 27, c: '#f08a24' },
  { x: 66, y: 56, w: 25, c: '#2450c4' },
  { x: 71, y: 48, w: 24, c: '#d8342c' },
] as const

export function Mutanabbi({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M0 78 H100 V100 H0Z" fill="#c9b48a" />
        <path d="M0 88 H100 M18 78 L12 88 M42 78 L40 88 M66 78 L68 88 M84 78 L90 88 M28 88 L26 100 M58 88 L60 100 M4 88 L0 100 M84 88 L88 100" {...fine} stroke="#8a7a58" />

        <rect x="36" y="56" width="28" height="24" fill="#e4d9c0" />
        <rect x="56" y="57" width="8" height="22" fill="#b9ad96" stroke="none" />
        <rect x="36" y="56" width="28" height="24" fill="none" />
        <rect x="32" y="51" width="36" height="6" rx="1.4" fill="#f3ead4" />

        <path d="M38 24 C42 18 47 17 50 17 C53 17 58 18 62 24 L65 51 H35Z" fill="#6b5236" />
        <path d="M53 18 C57 19 60 21 62 24 L65 51 H56 C58 40 57 28 53 18Z" fill="#4a3a2a" stroke="none" />
        <path d="M38 24 C42 18 47 17 50 17 C53 17 58 18 62 24 L65 51 H35Z" fill="none" />
        <path d="M46 19 C46 30 44 40 41 51 M54 19 C54 30 56 40 58 51" {...fine} />
        <path d="M61 25 C66 23 72 15 76 7 C77 5 80 6 80 9 C77 18 71 28 64 33Z" fill="#7d6444" />
        <circle cx="78" cy="6" r="3.4" fill="#8a6c46" />
        <path d="M39 24 C34 30 33 38 35 44 L40 45 C39 38 41 32 44 28Z" fill="#7d6444" />
        <path d="M44 12 C44 6 56 6 56 12 C56 19 53 22 50 22 C47 22 44 19 44 12Z" fill="#8a6c46" />
        <path d="M45 17 C46 25 54 25 55 17 C53 19 47 19 45 17Z" fill="#2a1c10" />
        <path d="M42 11 C41 2 59 2 58 11 C54 8 46 8 42 11Z" fill="#fff4d8" />
        <path d="M45 4 L55 9 M43.6 7 L50 10" {...fine} stroke="#8a7a58" strokeWidth="1.1" />

        {LEFT.map((b) => (
          <g key={b.y}>
            <rect x={b.x} y={b.y} width={b.w} height="8" rx="1.6" fill={b.c} />
            <path d={`M${String(b.x + 3)} ${String(b.y + 4)} H${String(b.x + b.w * 0.5)}`} stroke="#fff8e6" strokeWidth="1.4" />
          </g>
        ))}
        {RIGHT.map((b) => (
          <g key={b.y}>
            <rect x={b.x} y={b.y} width={b.w} height="8" rx="1.6" fill={b.c} />
            <path d={`M${String(b.x + 3)} ${String(b.y + 4)} H${String(b.x + b.w * 0.5)}`} stroke="#fff8e6" strokeWidth="1.4" />
          </g>
        ))}

        <path d="M22 84 C32 78 44 80 50 84 C56 80 68 78 78 84 L78 96 C68 90 56 92 50 96 C44 92 32 90 22 96Z" fill="#a8321f" />
        <path d="M25 83 C34 78 44 79 50 83 C56 79 66 78 75 83 L75 92 C66 88 56 89 50 93 C44 89 34 88 25 92Z" fill="#fff8e6" />
        <path d="M50 83 V93" strokeWidth="1.8" />
        <path d="M30 84 C36 82 42 82 46 85 M30 88 C36 86 42 86 46 89" {...fine} stroke="#a89878" />
        <g className="lm-mutanabbi-page">
          <path d="M50 83 C56 79 66 78 75 83 L75 92 C66 88 56 89 50 93Z" fill="#fff4d8" strokeWidth="1.8" />
          <path d="M55 84 C60 82 65 82 70 84 M55 88 C60 86 65 86 70 88" {...fine} stroke="#a89878" />
        </g>
      </g>
    </svg>
  )
}
