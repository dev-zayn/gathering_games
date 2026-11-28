import { cn } from '@/lib/utils'
import { FACE_SHADE, HEAD, NECK, OUTLINE, SHOULDERS } from './bust'
import { INK, P } from './palette'

/** The detective: a trench coat's collar up, a felt hat, one eye huge behind the magnifying glass. */
export function Detective({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('block', className)} aria-hidden>
      <g stroke={INK} {...OUTLINE}>
        <path d={SHOULDERS} fill={P.coat} />
        <path d={NECK} fill={P.skinShade} />
        <path d="M42 70 L50 86 L58 70 Q50 74 42 70 Z" fill={P.white} />
        <path d="M48 73 L52 73 L53 84 L50 88 L47 84 Z" fill={P.feltDeep} />
        {/* The collar turned up against the rain. */}
        <path d="M30 74 L37 54 L46 69 L44 86 Z" fill={P.coatDeep} />
        <path d="M70 74 L63 54 L54 69 L56 86 Z" fill={P.coatDeep} />
        <circle cx={38} cy={92} r={1.8} fill={P.feltDeep} />
        <circle cx={62} cy={92} r={1.8} fill={P.feltDeep} />
        <ellipse {...HEAD} fill={P.skin} />
      </g>
      <path d={FACE_SHADE} fill={P.skinShade} />
      <path d="M35.5 37 Q50 33 64.5 37 L64.5 42 Q50 45 35.5 42 Z" fill={INK} opacity={0.4} />
      <path d="M40 41 Q44 39.5 47 41" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx={43.5} cy={45.5} r={1.5} fill={INK} />
      <path d="M45 57 Q50 55.5 55 57.5" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <ellipse {...HEAD} fill="none" stroke={INK} strokeWidth={2.5} />
      {/* The hat. */}
      <g stroke={INK} {...OUTLINE} transform="rotate(4 50 34)">
        <ellipse cx={50} cy={35} rx={26} ry={5} fill={P.felt} />
        <path d="M34 35 Q33 18 42 16 Q50 21 58 16 Q67 18 66 35 Z" fill={P.felt} />
        <path d="M34.3 29.5 Q50 32 65.7 29.5 L66 35 Q50 37.5 34 35 Z" fill={P.feltDeep} />
      </g>
      {/* The glass: brass rim, the eye behind it twice its size, the handle down to the corner. */}
      <g stroke={INK} {...OUTLINE}>
        <path d="M66 58 L81 79" strokeWidth={7} />
        <path d="M66 58 L81 79" stroke={P.feltDeep} strokeWidth={3.5} />
        <circle cx={59} cy={47} r={11.5} fill="#bfe3ff" fillOpacity={0.45} stroke={P.lampDeep} strokeWidth={3.5} />
        <circle cx={59} cy={47} r={13.3} fill="none" strokeWidth={1.6} />
      </g>
      <ellipse cx={58} cy={46} rx={4.6} ry={3.6} fill={P.paperLit} stroke={INK} strokeWidth={1.6} />
      <circle cx={58.6} cy={46.4} r={2.4} fill={INK} />
      <path d="M52 40 Q54.5 37.5 58 37" fill="none" stroke={P.white} strokeWidth={2} strokeLinecap="round" />
    </svg>
  )
}
