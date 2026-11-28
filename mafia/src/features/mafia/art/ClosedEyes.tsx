import { cn } from '@/lib/utils'
import { P } from './palette'

/** Two eyes shut tight under the moon, for whoever has made their night's move. */
export function ClosedEyes({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 50" className={cn('block', className)} aria-hidden>
      <g fill="none" stroke={P.moon} strokeWidth={4} strokeLinecap="round">
        <path d="M14 22 Q30 36 46 22" />
        <path d="M74 22 Q90 36 106 22" />
        <path d="M18 28 L14 34 M30 31 L30 38 M42 28 L46 34 M78 28 L74 34 M90 31 L90 38 M102 28 L106 34" strokeWidth={3} />
      </g>
      <text x={112} y={12} fontFamily="Rakkas, serif" fontSize={13} fill={P.chalkFaint} direction="ltr">
        z
      </text>
      <text x={102} y={6} fontFamily="Rakkas, serif" fontSize={9} fill={P.chalkFaint} direction="ltr">
        z
      </text>
    </svg>
  )
}
