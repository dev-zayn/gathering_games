import type { Colour } from '@shared/ludo'
import { cn } from '@/lib/utils'
import { INK, TONES } from './palette'

/**
 * A pawn standing: a ball on a waisted body over a round foot, in its colour, lit from the
 * top left. The viewBox is 100 × 100 with the foot at the bottom, so the picture stands
 * on whatever its box is set on.
 */
export function Pawn({ colour, className }: { colour: Colour; className?: string }) {
  const t = TONES[colour]
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art overflow-visible', className)}>
      <ellipse cx="50" cy="91" rx="28" ry="6.5" fill="#000" opacity="0.3" />
      <g stroke={INK} strokeWidth="3.4" strokeLinejoin="round">
        <path d="M24 85C24 75 36 69 41 52H59C64 69 76 75 76 85C76 93 24 93 24 85Z" fill={t.base} />
        <ellipse cx="50" cy="52" rx="14.5" ry="4.8" fill={t.deep} />
        <circle cx="50" cy="32" r="17" fill={t.base} />
      </g>
      <path d="M59 54C63 70 72 75 73 84C70 88 62 89 56 89C62 82 60 68 55 55Z" fill={t.deep} opacity="0.45" />
      <path d="M58 20A17 17 0 0 1 60 46A20 20 0 0 0 58 20Z" fill={t.deep} opacity="0.45" />
      <path d="M33 83C33 76 40 71 44 57" stroke={t.lit} strokeWidth="4.5" strokeLinecap="round" fill="none" opacity="0.85" />
      <ellipse cx="43.5" cy="25" rx="6.5" ry="4.6" fill="#fff" opacity="0.75" transform="rotate(-32 43.5 25)" />
    </svg>
  )
}
