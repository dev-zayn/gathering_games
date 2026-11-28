import { cn } from '@/lib/utils'
import type { Look } from '../data/suspect-looks'
import { HEAD, NECK, OUTLINE, SHOULDERS } from './bust'
import { Headwear } from './Headwear'
import { INK } from './palette'

interface Props {
  look: Look
  /** Asleep at night: the eyes shut. */
  asleep?: boolean
  className?: string
}

/**
 * A seat's mugshot: their bust against the station's wall with its height
 * lines, in the coat, skin and hat of the seat's look.
 */
export function Suspect({ look, asleep = false, className }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={cn('block', className)} aria-hidden>
      <rect width={100} height={100} fill={look.wall} />
      <g stroke={INK} strokeOpacity={0.18} strokeWidth={1}>
        <path d="M0 20 H100 M0 40 H100 M0 60 H100 M0 80 H100" />
      </g>
      <Headwear look={look} layer="back" />
      <g stroke={INK} {...OUTLINE}>
        <path d={SHOULDERS} fill={look.coat} />
        <path d={NECK} fill={look.skinShade} />
        <path d="M42 70 L50 84 L58 70 Q50 74 42 70 Z" fill={look.wall} />
        <ellipse cx={35} cy={48} rx={3} ry={4.5} fill={look.skin} />
        <ellipse cx={65} cy={48} rx={3} ry={4.5} fill={look.skinShade} />
        <ellipse {...HEAD} fill={look.skin} />
      </g>
      <path d="M50 28 Q65 28 65 46 Q65 64 50 64 Q57 56 57 46 Q57 34 50 28 Z" fill={look.skinShade} />
      {asleep ? (
        <path d="M40.5 46 Q44 48.5 47.5 46 M52.5 46 Q56 48.5 59.5 46" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      ) : (
        <>
          <circle cx={44} cy={46} r={1.6} fill={INK} />
          <circle cx={56} cy={46} r={1.6} fill={INK} />
        </>
      )}
      <path d="M45.5 57.5 Q50 59 54.5 57.5" fill="none" stroke={INK} strokeWidth={1.7} strokeLinecap="round" />
      <ellipse {...HEAD} fill="none" stroke={INK} strokeWidth={2.5} />
      <Headwear look={look} layer="front" />
    </svg>
  )
}
