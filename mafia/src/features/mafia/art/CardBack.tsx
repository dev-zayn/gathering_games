import { useId } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from './palette'

/** Every role card's back, the same for all: a night-blue lattice, a lamp-gold frame, the fedora on a red moon. */
export function CardBack({ className }: { className?: string }) {
  const id = useId()
  const lattice = `${id}-lattice`
  return (
    <svg viewBox="0 0 100 140" className={cn('block', className)} aria-hidden direction="rtl">
      <defs>
        <pattern id={lattice} width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={12} height={12} fill={P.night} />
          <path d="M0 0 H12 M0 0 V12" stroke={P.nightLit} strokeWidth={2} />
        </pattern>
      </defs>
      <rect x={1.5} y={1.5} width={97} height={137} rx={9} fill={P.nightDeep} stroke={INK} strokeWidth={3} />
      <rect x={8} y={8} width={84} height={124} rx={5} fill={`url(#${lattice})`} stroke={P.lamp} strokeWidth={2} />
      <rect x={11} y={11} width={78} height={118} rx={3} fill="none" stroke={P.lampDeep} strokeWidth={1} />
      <circle cx={50} cy={64} r={25} fill={P.blood} stroke={INK} strokeWidth={2.5} />
      <circle cx={50} cy={64} r={21.5} fill="none" stroke={P.bloodLit} strokeWidth={1.2} strokeDasharray="2 3" />
      {/* The fedora, a black cut-out. */}
      <g fill={INK}>
        <ellipse cx={50} cy={71} rx={21} ry={4.5} />
        <path d="M36 71 Q35 52 43 50 Q50 55 57 50 Q65 52 64 71 Z" />
      </g>
      <path d="M36.6 64.5 Q50 67 63.4 64.5" fill="none" stroke={P.bloodDeep} strokeWidth={2.5} />
      <text x={50} y={113} textAnchor="middle" fontFamily="Rakkas, serif" fontSize={15} fill={P.lamp}>
        المافيا
      </text>
    </svg>
  )
}
