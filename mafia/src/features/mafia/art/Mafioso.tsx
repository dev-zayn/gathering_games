import { cn } from '@/lib/utils'
import { FACE_SHADE, HEAD, NECK, OUTLINE, SHOULDERS } from './bust'
import { INK, P } from './palette'

/** The mafia: a pinstripe suit, a red tie and a rose, eyes glinting under a fedora's brim. */
export function Mafioso({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('block', className)} aria-hidden>
      <g stroke={INK} {...OUTLINE}>
        <path d={SHOULDERS} fill={P.charcoal} />
        {/* Pinstripes, faint and thin. */}
        <g stroke={P.charcoalLit} strokeWidth={1}>
          <path d="M20 80 L18 99 M28 74 L26 99 M72 74 L74 99 M80 80 L82 99" />
        </g>
        <path d={NECK} fill={P.skinShade} />
        <path d="M41 70 L50 92 L59 70 Q50 74 41 70 Z" fill={P.white} />
        <path d="M47.5 73 L52.5 73 L54.5 88 L50 95 L45.5 88 Z" fill={P.blood} />
        <path d="M32 72 L42 70 L50 93 L38 86 Z" fill={P.charcoalLit} />
        <path d="M68 72 L58 70 L50 93 L62 86 Z" fill={P.charcoalLit} />
        {/* The rose in the lapel. */}
        <path d="M63 84 Q60 89 64 90" fill="none" stroke={P.doctorDeep} strokeWidth={2} />
        <circle cx={65} cy={81} r={4} fill={P.blood} />
        <path d="M63.5 81 Q65 79 66.5 81 Q65 83 63.5 81" fill="none" stroke={P.bloodDeep} strokeWidth={1.2} />
        <ellipse cx={35} cy={48} rx={3} ry={4.5} fill={P.skin} />
        <ellipse cx={65} cy={48} rx={3} ry={4.5} fill={P.skinShade} />
        <ellipse {...HEAD} fill={P.skin} />
      </g>
      <path d={FACE_SHADE} fill={P.skinShade} />
      {/* The brim's shadow over the eyes, and the eyes glinting in it. */}
      <path d="M35.5 36 Q50 32 64.5 36 L64 47 Q50 50 36 47 Z" fill={INK} opacity={0.62} />
      <ellipse cx={44} cy={43} rx={2.4} ry={1.1} fill={P.paperLit} />
      <ellipse cx={56} cy={43} rx={2.4} ry={1.1} fill={P.paperLit} />
      <path d="M43 55 Q50 51.5 57 55 Q50 54 43 55 Z" fill={P.hair} stroke={P.hair} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M46 59 Q50 60.5 54 59" fill="none" stroke={INK} strokeWidth={1.4} strokeLinecap="round" />
      <ellipse {...HEAD} fill="none" stroke={INK} strokeWidth={2.5} />
      {/* The fedora, cocked a little. */}
      <g stroke={INK} {...OUTLINE} transform="rotate(-6 50 34)">
        <ellipse cx={50} cy={35} rx={28} ry={5.5} fill={P.charcoal} />
        <path d="M33 35 Q32 17 41 15 Q50 20 59 15 Q68 17 67 35 Z" fill={P.charcoal} />
        <path d="M33.4 29 Q50 31.5 66.6 29 L67 35 Q50 37.5 33 35 Z" fill={P.blood} />
        <path d="M44 18 Q50 22 56 18" fill="none" stroke={P.charcoalLit} strokeWidth={1.5} />
      </g>
    </svg>
  )
}
