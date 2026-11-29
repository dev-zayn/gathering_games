import { cn } from '@/lib/utils'
import { INK, P } from './palette'

/** The show's prize: a gold crown with three points, a velvet band and its jewels (viewBox 0 0 100 72). */
export function Crown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 72" className={cn('block overflow-visible', className)} aria-hidden>
      <g stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
        <path d="M10 58 L6 18 L30 38 L50 6 L70 38 L94 18 L90 58 Z" fill={P.gold} />
        <path d="M50 6 L58 30 L70 38 L50 22 L30 38 L42 30 Z" fill={P.goldLit} stroke="none" />
        <rect x={8} y={54} width={84} height={14} rx={4} fill={P.velvet} />
        <circle cx={6} cy={16} r={5} fill={P.goldLit} />
        <circle cx={50} cy={6} r={5.5} fill={P.goldLit} />
        <circle cx={94} cy={16} r={5} fill={P.goldLit} />
        <circle cx={30} cy={61} r={4} fill={P.sky} strokeWidth={2} />
        <circle cx={50} cy={61} r={4.5} fill={P.mint} strokeWidth={2} />
        <circle cx={70} cy={61} r={4} fill={P.rose} strokeWidth={2} />
      </g>
      <path d="M18 50 L16 30" stroke={P.white} strokeOpacity={0.7} strokeWidth={3} strokeLinecap="round" />
    </svg>
  )
}
