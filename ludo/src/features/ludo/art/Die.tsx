import { cn } from '@/lib/utils'
import { INK, WHITE } from './palette'

/** Each face's pips, on a 100 × 100 face. */
const PIPS: Readonly<Record<number, readonly (readonly [number, number])[]>> = {
  1: [[50, 50]],
  2: [
    [29, 29],
    [71, 71],
  ],
  3: [
    [27, 27],
    [50, 50],
    [73, 73],
  ],
  4: [
    [29, 29],
    [71, 29],
    [29, 71],
    [71, 71],
  ],
  5: [
    [27, 27],
    [73, 27],
    [50, 50],
    [27, 73],
    [73, 73],
  ],
  6: [
    [30, 26],
    [30, 50],
    [30, 74],
    [70, 26],
    [70, 50],
    [70, 74],
  ],
}

/** The white die with black pips, a face up (none: a blank face, nothing thrown yet). */
export function Die({ value, className }: { value: number | null; className?: string }) {
  const pips = value === null ? [] : (PIPS[value] ?? [])
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art overflow-visible', className)}>
      <rect x="6" y="10" width="90" height="90" rx="21" fill="#000" opacity="0.3" />
      <rect x="4" y="4" width="90" height="90" rx="21" fill={WHITE} stroke={INK} strokeWidth="4" />
      <path d="M12 80C30 88 70 88 86 76V73C86 84 78 90 69 90H29C20 90 12 84 12 80Z" fill="#d8ccb8" opacity="0.7" />
      <path d="M16 22C18 14 24 10 32 10H58" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.9" />
      {pips.map(([x, y]) => (
        <g key={`${String(x)}-${String(y)}`}>
          <circle cx={x - 1} cy={y - 1} r={value === 1 ? 11 : 8.5} fill={INK} />
          <circle cx={x - 3} cy={y - 3.5} r={value === 1 ? 3.2 : 2.4} fill="#fff" opacity="0.35" />
        </g>
      ))}
    </svg>
  )
}
