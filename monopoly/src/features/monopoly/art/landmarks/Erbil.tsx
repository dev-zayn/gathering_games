import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

// A tell, and on it a ring of old house fronts shouldered together into a wall,
// no two roofs at one height, the great gate standing up in the middle.
const WALL = 'M9 58 V40 H14 V36 H21 V38 H27 V33 H32 V35 H37 V28 H63 V34 H68 V32 H74 V38 H80 V35 H86 V40 H91 V58 C80 68 20 68 9 58Z'
const SEAMS = 'M14 40 V60 M21 38 V62 M27 38 V63.6 M32 35 V64.4 M68 34 V64.4 M74 38 V63.6 M80 38 V62 M86 40 V60'
const SLITS = [
  [11.5, 47], [17.5, 44], [24, 48], [29.5, 42], [34.5, 47],
  [65.5, 47], [71, 42], [77, 48], [83, 44], [88.5, 47],
] as const
const LOWER = [
  [17.5, 55], [24, 57.5], [29.5, 58.5], [34.5, 59.4],
  [65.5, 59.4], [71, 58.5], [77, 57.5], [83, 55],
] as const

export function Erbil({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M1 97 C5 84 9 70 17 56 L83 56 C91 70 95 84 99 97Z" fill="#cfae70" />
        <path d="M70 56 H83 C91 70 95 84 99 97 H80 C78 82 74 68 70 56Z" fill="#a98a50" stroke="none" />
        <path d="M1 97 C4 88 7 80 10 74 C24 80 76 80 90 74 C93 80 96 88 99 97Z" fill="#8fae52" />
        <path d="M1 97 C5 84 9 70 17 56 L83 56 C91 70 95 84 99 97Z" fill="none" />
        <path d="M42 68 L33 97 H67 L58 68Z" fill="#edd9a8" />
        <path d="M43 78 H57 M40 87 H60" {...fine} stroke="#a08a58" />

        <path d={WALL} fill="#dba868" />
        <path d="M68 34 H74 V38 H80 V35 H86 V40 H91 V58 C86 62 78 65 68 66Z" fill="#b57c44" stroke="none" />
        <path d={SEAMS} {...fine} stroke="#6e4322" strokeWidth="1.2" />
        <path d={WALL} fill="none" />
        {SLITS.map(([x, y]) => <rect key={x} x={x - 1.3} y={y} width="2.6" height="5" rx="1.3" fill="#33231a" stroke="none" />)}
        {LOWER.map(([x, y]) => <path key={x} d={`M${String(x - 2)} ${String(y + 5)} V${String(y + 2)} A2 2 0 0 1 ${String(x + 2)} ${String(y + 2)} V${String(y + 5)}Z`} fill="#33231a" stroke="none" />)}

        <rect x="37" y="18" width="26" height="54" rx="1" fill="#e8ba7e" />
        <path d="M57 19 H63 V72 H57Z" fill="#b57c44" stroke="none" />
        <rect x="37" y="18" width="26" height="54" rx="1" fill="none" />
        <rect x="34.5" y="14" width="31" height="6" rx="1.4" fill="#f4d49c" />
        <path d="M41 72 V48 C41 38 50 33 50 33 C50 33 59 38 59 48 V72Z" fill="#a86c3c" />
        <path d="M45 72 V50 C45 44 50 40 50 40 C50 40 55 44 55 50 V72Z" fill="#33231a" />
        <path d="M42 25 H58 M42 28.5 H58" {...fine} stroke="#6e4322" strokeWidth="1.2" />

        <path d="M50 14 V2" strokeWidth="2.8" />
        <g className="lm-erbil-flag">
          <path d="M50.5 2.5 C56 0.5 62 4.5 70 2.5 L66.5 7.5 L70 12.5 C62 14.5 56 10.5 50.5 12.5Z" fill="#d8342c" />
        </g>
      </g>
    </svg>
  )
}
