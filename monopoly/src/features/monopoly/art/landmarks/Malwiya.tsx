import { cn } from '@/lib/utils'
import { ink, type ArtProps } from './ink'

// The ramp winds up round a drum that narrows as it climbs: each band of wall
// tilts the way the ramp climbs, with the ledge below it standing proud.
const TIERS = Array.from({ length: 6 }, (_, i) => {
  const y = 84 - i * 11.4
  const w = 33 - i * 4.2
  const s = 3.6
  const n = w - 4.2
  const f = (v: number) => v.toFixed(1)
  return {
    y,
    wall: `M${f(50 - n)} ${f(y + s)} L${f(50 + n)} ${f(y - s)} L${f(50 + n)} ${f(y - s - 10.8)} L${f(50 - n)} ${f(y + s - 10.8)}Z`,
    ledge: `M${f(50 - w)} ${f(y + s + 1)} L${f(50 + w)} ${f(y - s + 1)} L${f(50 + n)} ${f(y - s - 2)} L${f(50 - n)} ${f(y + s - 2)}Z`,
    shade: `M${f(50 + n * 0.45)} ${f(y - s * 0.45)} L${f(50 + n)} ${f(y - s)} L${f(50 + n)} ${f(y - s - 10.8)} L${f(50 + n * 0.45)} ${f(y - s * 0.45 - 10.8)}Z`,
    niches: [-0.5, 0, 0.5].map((k) => ({ x: 50 + n * k, y: y - s * k - 7 })),
  }
})

export function Malwiya({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <g className="lm-malwiya-cloud">
          <path d="M66 22 C63 22 62 18 66 17 C66 12 73 11 75 15 C78 11 86 13 85 18 C89 18 90 22 86 22Z" fill="#fff8e6" />
        </g>
        <rect x="6" y="88" width="88" height="9" rx="1.6" fill="#a97a40" />
        <rect x="6" y="88" width="88" height="3.4" fill="#c99a5e" stroke="none" />
        <path d="M18 91 V97 M30 91 V97 M42 91 V97 M58 91 V97 M70 91 V97 M82 91 V97" stroke="#6e4322" strokeWidth="1.4" />
        <rect x="6" y="88" width="88" height="9" rx="1.6" fill="none" />
        <path d="M43 17 C43 9 57 9 57 17 V21 H43Z" fill="#c99a5e" />
        <path d="M47.5 21 V16.5 Q50 13 52.5 16.5 V21Z" fill="#33231a" stroke="none" />
        {TIERS.map((t) => (
          <g key={t.y}>
            <path d={t.ledge} fill="#edcf96" />
            <path d={t.wall} fill="#c99a5e" />
            <path d={t.shade} fill="#a97a40" stroke="none" />
            <path d={t.wall} fill="none" />
            {t.niches.map((n) => (
              <rect key={n.x} x={n.x - 1.1} y={n.y} width="2.2" height="5.2" rx="1.1" fill="#6e4322" stroke="none" />
            ))}
          </g>
        ))}
        <g className="lm-malwiya-climber">
          <circle cx="36" cy="62.5" r="1.9" fill="#d8342c" strokeWidth="1" />
          <path d="M36 64.4 V69" stroke="#d8342c" strokeWidth="2.2" />
        </g>
      </g>
    </svg>
  )
}
