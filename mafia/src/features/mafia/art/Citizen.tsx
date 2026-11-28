import { cn } from '@/lib/utils'
import { FACE_SHADE, HEAD, NECK, OUTLINE, SHOULDERS } from './bust'
import { INK, P } from './palette'

/** A citizen: a cardigan over a shirt, a flat cap, an honest smile (or so they say). */
export function Citizen({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('block', className)} aria-hidden>
      <g stroke={INK} {...OUTLINE}>
        <path d={SHOULDERS} fill={P.citizen} />
        <path d="M74 76 C86 80 92 88 94 100 L80 100 Z" fill={P.citizenDeep} stroke="none" />
        <path d={NECK} fill={P.skinShade} />
        <path d="M38 71 L50 96 L62 71 Q50 75 38 71 Z" fill={P.white} />
        <path d="M41 70 L48 80 L50 74 Z" fill={P.white} />
        <path d="M59 70 L52 80 L50 74 Z" fill={P.white} />
        <path d="M36 72 L50 99 L64 72" fill="none" stroke={P.citizenDeep} strokeWidth={3} />
        <circle cx={50} cy={88} r={1.6} fill={P.paperLit} />
        <ellipse cx={35} cy={48} rx={3} ry={4.5} fill={P.skin} />
        <ellipse cx={65} cy={48} rx={3} ry={4.5} fill={P.skinShade} />
        <ellipse {...HEAD} fill={P.skin} />
      </g>
      <path d={FACE_SHADE} fill={P.skinShade} />
      <path d="M40.5 42 Q44 40.5 47 42 M53 42 Q56 40.5 59.5 42" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx={44} cy={46} r={1.5} fill={INK} />
      <circle cx={56} cy={46} r={1.5} fill={INK} />
      <path d="M43 52.5 Q50 50 57 52.5 Q50 55 43 52.5 Z" fill={P.hair} />
      <path d="M44.5 57 Q50 61 55.5 57" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx={40} cy={53} r={2.4} fill={P.bloodLit} opacity={0.35} />
      <ellipse {...HEAD} fill="none" stroke={INK} strokeWidth={2.5} />
      {/* The flat cap, its peak over the brow. */}
      <g stroke={INK} {...OUTLINE}>
        <path d="M33.5 38 Q32 24 49 23 Q67 23 67.5 36 Q60 33 50 33 Q40 33 33.5 38 Z" fill={P.felt} />
        <path d="M38 27 L62 27 M35 32 L65 31" fill="none" stroke={P.feltDeep} strokeWidth={1.2} />
        <path d="M32 38.5 Q50 30 68 36 Q70 40 64 41 Q50 38 36 42 Q31 42 32 38.5 Z" fill={P.feltDeep} />
      </g>
    </svg>
  )
}
