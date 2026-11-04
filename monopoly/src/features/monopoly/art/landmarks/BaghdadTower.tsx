import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

const PANES = [29, 35, 41, 47, 53, 59, 65, 71] as const
const SLITS = [46, 54, 62, 70, 78] as const

export function BaghdadTower({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <circle className="lm-baghdadTower-halo" cx="50" cy="6" r="6.5" fill="#d8342c" opacity=".35" />
      <g {...ink}>
        <g className="lm-baghdadTower-cloud1">
          <path d="M4 52 C0 52 0 46 5 45 C5 38 14 38 16 42 C20 37 30 39 29 45 C34 45 34 52 29 52Z" fill="#fff8e6" />
        </g>
        <g className="lm-baghdadTower-cloud2">
          <path d="M68 76 C64 76 64 70 69 69 C69 62 78 62 80 66 C84 61 94 63 93 69 C98 69 98 76 93 76Z" fill="#fff8e6" />
        </g>
        <rect x="24" y="90" width="52" height="7" rx="1.4" fill="#8ea9b8" />
        <rect x="32" y="84" width="36" height="7" rx="1.4" fill="#bcd0da" />
        <path d="M44 38 L40 85 H60 L56 38Z" fill="#dce8ee" />
        <path d="M51 38 H56 L60 85 H53Z" fill="#8ea9b8" stroke="none" />
        <path d="M44 38 L40 85 H60 L56 38Z" fill="none" />
        {SLITS.map((y) => <rect key={y} x="46.4" y={y - 3} width="3.4" height="5.4" rx="1" fill="#2450c4" stroke="none" />)}

        <path d="M49 14 V5" strokeWidth="3" />
        <path d="M51 14 V5" strokeWidth="1" />
        <path d="M43 18 L44 12 H56 L57 18Z" fill="#bcd0da" />
        <path d="M34 22 C36 16 64 16 66 22Z" fill="#dce8ee" />
        <path d="M19 28 C19 20 81 20 81 28 C81 38 70 41 50 41 C30 41 19 38 19 28Z" fill="#dce8ee" strokeWidth="2.6" />
        <path d="M62 22 C74 23 81 25 81 28 C81 38 70 41 56 41 C66 36 66 28 62 22Z" fill="#8ea9b8" stroke="none" />
        <path d="M19 28 C19 20 81 20 81 28 C81 38 70 41 50 41 C30 41 19 38 19 28Z" fill="none" strokeWidth="2.6" />
        <path d="M21 31 C28 35 72 35 79 31 L78 34 C72 38 28 38 22 34Z" fill="#2450c4" strokeWidth="1.2" />
        {PANES.map((x) => <path key={x} d={`M${String(x)} 32 L${String(x)} 36.8`} {...fine} stroke="#8fd3e8" strokeWidth="2" />)}
        <path d="M23 26 C30 23 42 22 50 22" fill="none" stroke="#fff" strokeWidth="2" />
        <circle cx="50" cy="5" r="3" fill="#d8342c" strokeWidth="1.8" />
      </g>
    </svg>
  )
}
