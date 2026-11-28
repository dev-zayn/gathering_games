import { cn } from '@/lib/utils'
import { FACE_SHADE, HEAD, NECK, OUTLINE, SHOULDERS } from './bust'
import { INK, P } from './palette'

/** The doctor: a white coat over green scrubs, a stethoscope, round glasses and the head mirror. */
export function Doctor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('block', className)} aria-hidden>
      <g stroke={INK} {...OUTLINE}>
        <path d={SHOULDERS} fill={P.white} />
        <path d="M74 76 C86 80 92 88 94 100 L78 100 Z" fill={P.whiteShade} stroke="none" />
        <path d={NECK} fill={P.skinShade} />
        <path d="M40 70 L50 90 L60 70 Q50 74 40 70 Z" fill={P.doctor} />
        <path d="M31 73 L41 70 L50 92 L40 98 Z" fill={P.white} />
        <path d="M69 73 L59 70 L50 92 L60 98 Z" fill={P.whiteShade} />
        {/* The stethoscope round the neck, its bell on the chest. */}
        <path d="M39 68 C37 82 44 88 52 88" fill="none" strokeWidth={3} />
        <path d="M61 68 C63 76 60 80 56 80" fill="none" strokeWidth={3} />
        <circle cx={56} cy={88} r={4.2} fill={P.silver} />
        <ellipse cx={35} cy={48} rx={3} ry={4.5} fill={P.skin} />
        <ellipse cx={65} cy={48} rx={3} ry={4.5} fill={P.skinShade} />
        <ellipse {...HEAD} fill={P.skin} />
      </g>
      <path d={FACE_SHADE} fill={P.skinShade} />
      <g stroke={INK} {...OUTLINE}>
        {/* Neat hair, parted. */}
        <path d="M35 44 Q33 26 50 26 Q67 26 65 44 Q63 34 55 32 Q47 36 38 35 Q36 39 35 44 Z" fill={P.hair} />
        <circle cx={44} cy={46} r={4.6} fill={P.paperLit} fillOpacity={0.35} strokeWidth={2} />
        <circle cx={56} cy={46} r={4.6} fill={P.paperLit} fillOpacity={0.35} strokeWidth={2} />
        <path d="M48.6 46 L51.4 46" strokeWidth={2} />
      </g>
      <circle cx={44} cy={46.5} r={1.4} fill={INK} />
      <circle cx={56} cy={46.5} r={1.4} fill={INK} />
      <path d="M44 56 Q50 60 56 56" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <ellipse {...HEAD} fill="none" stroke={INK} strokeWidth={2.5} />
      {/* The head mirror on its band. */}
      <path d="M35.5 38 Q50 33 64.5 38" fill="none" stroke={P.charcoal} strokeWidth={2.5} />
      <circle cx={50} cy={31} r={6.5} fill={P.silver} stroke={INK} strokeWidth={2.5} />
      <circle cx={50} cy={31} r={2.2} fill={P.night} />
      <path d="M46 28 Q47.5 26.5 49.5 26.2" fill="none" stroke={P.white} strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  )
}
