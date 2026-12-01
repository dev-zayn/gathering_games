import { cn } from '@/lib/utils'
import { circle, INK } from '../kit'
import { P } from '../palette'

/** The puffs, big to small along the drift (down-left to up-right). */
const PUFFS: readonly (readonly [number, number, number])[] = [
  [34, 66, 19],
  [54, 70, 15],
  [28, 50, 13],
  [50, 52, 18],
  [68, 56, 13],
  [70, 38, 10],
  [82, 26, 7],
  [91, 15, 4.5],
]
const at = (k: number, dx: number, dy: number) => PUFFS.map(([x, y, r]) => circle(x + dx * r, y + dy * r, r * k)).join('')

/** A drifting puff of smoke: grey billows, dark beneath, lit on top, trailing off. */
export function Smoke({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={at(1, 0, 0)} fill={P.ink} strokeWidth={6} />
        <path d={at(1, 0, 0)} fill={P.panelLit} stroke="none" />
        <path d={at(0.84, -0.08, -0.14)} fill={P.steel} stroke="none" />
        <path d={at(0.46, -0.24, -0.38)} fill={P.steelLit} stroke="none" />
      </g>
    </svg>
  )
}
