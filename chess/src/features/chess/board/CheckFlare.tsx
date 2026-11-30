import type { Square } from '@shared/chess/types'
import { cellOf } from './geometry'

/** The king in check: its square glows red from the middle, flaring as the check lands. */
export function CheckFlare({ sq, flip }: { sq: Square; flip: boolean }) {
  const { col, row } = cellOf(sq, flip)
  return (
    <span
      key={sq}
      aria-hidden
      className="pointer-events-none absolute size-1/8 animate-flare"
      style={{
        left: `${String(col * 12.5)}%`,
        top: `${String(row * 12.5)}%`,
        background: 'radial-gradient(circle, rgb(255 70 40 / 0.95) 0%, rgb(220 40 20 / 0.6) 40%, transparent 72%)',
      }}
    />
  )
}
