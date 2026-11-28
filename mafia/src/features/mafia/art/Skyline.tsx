import { cn } from '@/lib/utils'
import { P } from './palette'

/** Each block: where it stands, how wide and how tall (viewBox 0 0 400 140). */
const BLOCKS: readonly (readonly [number, number, number])[] = [
  [0, 46, 70],
  [40, 34, 104],
  [70, 52, 82],
  [118, 30, 122],
  [144, 58, 66],
  [196, 40, 96],
  [232, 54, 116],
  [282, 36, 74],
  [314, 48, 100],
  [358, 42, 84],
]

/** Which windows burn tonight: a fixed scatter, so the city never flickers between screens. */
const lit = (b: number, row: number, col: number) => (b * 7 + row * 5 + col * 3) % 9 < 2

interface Props {
  /** The day dims the windows and warms the walls. */
  tone?: 'night' | 'day'
  className?: string
}

/** The city's rooftops against the sky: a water tower, an antenna, a few windows still burning. */
export function Skyline({ tone = 'night', className }: Props) {
  const wall = tone === 'night' ? P.nightDeep : '#22182b'
  const edge = tone === 'night' ? P.night : '#33243c'
  const glow = tone === 'night' ? P.lamp : '#5b3f4f'
  return (
    <svg viewBox="0 0 400 140" preserveAspectRatio="xMidYMax slice" className={cn('block', className)} aria-hidden>
      {/* The water tower on the tall block's roof, the antenna on its neighbour. */}
      <g fill={wall}>
        <rect x={124} y={4} width={18} height={12} rx={2} />
        <path d="M126 16 L124 18 M140 16 L142 18" stroke={wall} strokeWidth={2} />
        <path d="M258 24 L260 0 L262 24 Z" />
      </g>
      {BLOCKS.map(([x, w, h], b) => {
        const top = 140 - h
        const rows = Math.floor((h - 14) / 14)
        const cols = Math.floor((w - 8) / 10)
        return (
          <g key={x}>
            <rect x={x} y={top} width={w} height={h} fill={wall} />
            <rect x={x} y={top} width={w} height={3} fill={edge} />
            {Array.from({ length: rows }, (_, r) =>
              Array.from({ length: cols }, (_, c) => (
                <rect
                  key={`${String(r)}-${String(c)}`}
                  x={x + 6 + c * 10}
                  y={top + 10 + r * 14}
                  width={5}
                  height={7}
                  fill={lit(b, r, c) ? glow : edge}
                  opacity={lit(b, r, c) ? 0.9 : 0.7}
                />
              )),
            )}
          </g>
        )
      })}
    </svg>
  )
}
