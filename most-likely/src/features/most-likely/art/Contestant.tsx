import { cn } from '@/lib/utils'
import type { Look } from '../data/contestant-looks'
import { Hair } from './Hair'
import { INK } from './palette'

const LINE = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

interface Props {
  look: Look
  /** The crowned one beams, mouth open. */
  beaming?: boolean
  className?: string
}

/**
 * A contestant from the chest up, smiling at the camera: a big round head,
 * the seat's hairdo, skin and shirt (viewBox 0 0 100 100, transparent behind).
 */
export function Contestant({ look, beaming = false, className }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={cn('block', className)} aria-hidden>
      <g {...LINE}>
        <path d="M10 100 C12 84 22 77 36 74 Q50 71 64 74 C78 77 88 84 90 100 Z" fill={look.shirt} />
        <path d="M72 78 C82 82 88 90 90 100 L76 100 Z" fill={look.shirtShade} stroke="none" />
        <path d="M43 62 L43 76 Q50 80 57 76 L57 62 Z" fill={look.skinShade} />
        <path d="M40 74 Q50 84 60 74" fill="none" />
        <ellipse cx={28} cy={49} rx={4} ry={5.5} fill={look.skin} />
        <ellipse cx={72} cy={49} rx={4} ry={5.5} fill={look.skinShade} />
        <circle cx={50} cy={46} r={22} fill={look.skin} />
      </g>
      <path d="M58 25.6 Q72 30 72 46 Q72 64 56 67.4 Q65 58 65 46 Q65 33 58 25.6 Z" fill={look.skinShade} />
      <circle cx={50} cy={46} r={22} fill="none" {...LINE} />
      {/* Eyes, brows, cheeks, and the smile (a wide open one when crowned). */}
      {beaming ? (
        <path d="M38 46 Q42 41 46 46 M54 46 Q58 41 62 46" fill="none" {...LINE} strokeWidth={2.6} />
      ) : (
        <>
          <ellipse cx={42} cy={46} rx={2.4} ry={3} fill={INK} />
          <ellipse cx={58} cy={46} rx={2.4} ry={3} fill={INK} />
          <circle cx={42.8} cy={45} r={0.8} fill="#ffffff" />
          <circle cx={58.8} cy={45} r={0.8} fill="#ffffff" />
        </>
      )}
      <path d="M37 39 Q42 36.5 46 38.5 M54 38.5 Q58 36.5 63 39" fill="none" {...LINE} strokeWidth={2} />
      <circle cx={36} cy={53} r={3.4} fill="#ff7a9a" opacity={0.35} />
      <circle cx={64} cy={53} r={3.4} fill="#ff7a9a" opacity={0.35} />
      {beaming ? (
        <path d="M41 54 Q50 66 59 54 Z" fill={INK} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      ) : (
        <path d="M43 55 Q50 60 57 55" fill="none" {...LINE} />
      )}
      <Hair look={look} />
    </svg>
  )
}
