import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

const COLS = Array.from({ length: 7 }, (_, i) => {
  const top = (k: number) => (12 + (76 / 7) * k).toFixed(1)
  const low = (k: number) => (3 + (94 / 7) * k).toFixed(1)
  return {
    k: i,
    slope: `M${top(i)} 5 L${top(i + 1)} 5 L${low(i + 1)} 28 L${low(i)} 28Z`,
    tab: `M${low(i)} 28 L${low(i + 1)} 28 L${low(i + 1)} 33 A${(47 / 7).toFixed(2)} ${(47 / 7).toFixed(2)} 0 0 1 ${low(i)} 33Z`,
    fill: i % 2 ? '#fff4d8' : '#d8342c',
  }
})
const SACKS = [
  { x: 4, spice: '#f4c92f', shade: '#d9981c' },
  { x: 34, spice: '#d8342c', shade: '#a8201c' },
  { x: 64, spice: '#6fa83f', shade: '#4d8a2c' },
] as const

export function Hunood({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <rect x="8" y="26" width="84" height="70" fill="#4a2f1a" />
        <path d="M8 56 H92" stroke="#2a1c10" strokeWidth="3" />
        <rect x="16" y="42" width="11" height="14" rx="3" fill="#d9791f" strokeWidth="1.6" />
        <rect x="35" y="40" width="12" height="16" rx="3" fill="#59c3a0" strokeWidth="1.6" />
        <rect x="54" y="43" width="10" height="13" rx="3" fill="#e0559a" strokeWidth="1.6" />
        <rect x="73" y="41" width="12" height="15" rx="3" fill="#f4dcae" strokeWidth="1.6" />
        <path d="M5 28 V96 M95 28 V96" strokeWidth="3.4" />
        {SACKS.map((s) => (
          <g key={s.x} transform={`translate(${String(s.x)} 0)`}>
            <path d="M3 70 C-1 80 0 90 4 96 H28 C32 90 33 80 29 70Z" fill="#c9a36a" />
            <path d="M3 76 C1 84 2 90 5 95 L9 95 C6 88 6 80 8 72Z" fill="#e0c48a" stroke="none" />
            <path d="M29 74 C31 82 30 90 27 95 L23 95 C26 88 26 80 25 72Z" fill="#a07c44" stroke="none" />
            <path d="M3 70 C-1 80 0 90 4 96 H28 C32 90 33 80 29 70Z" fill="none" />
            <path d="M3 70 C3 54 29 54 29 70Z" fill={s.spice} />
            <path d="M18 57 C24 59 28 63 28.6 69 L22 69 C22 64 21 60 18 57Z" fill={s.shade} stroke="none" />
            <path d="M3 70 C3 54 29 54 29 70Z" fill="none" />
            <ellipse cx="16" cy="71" rx="15" ry="4.6" fill="#e0c48a" />
            <path d="M3 71 C8 74 24 74 29 71" {...fine} stroke="#8a6a34" />
          </g>
        ))}
        <path d="M4 96 H96" strokeWidth="2.6" />
        <g className="lm-hunood-awning">
          {COLS.map((c) => <path key={c.k} d={c.tab} fill={c.fill} />)}
        </g>
        {COLS.map((c) => <path key={c.k} d={c.slope} fill={c.fill} />)}
        <path d="M3 28 H97" strokeWidth="2.6" />
        <path d="M12 5 H88" strokeWidth="3" />
      </g>
    </svg>
  )
}
