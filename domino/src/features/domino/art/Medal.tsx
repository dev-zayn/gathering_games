import { cn } from '@/lib/utils'
import { BRASS, INK, TONES, starPath } from './palette'

/** A winner's medal: a ribbon in the seats' chalk colours, an amber disc with a star. */
export function Medal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <path d="M30 3H50L58 44H40Z" fill={TONES[0].base} />
        <path d="M50 3H70L60 44H42Z" fill={TONES[3].base} />
        <path d="M44 3H56L53 40H47Z" fill={TONES[2].base} strokeWidth="2" />
        <circle cx="50" cy="66" r="27" fill={BRASS.base} />
        <circle cx="50" cy="66" r="19" fill={BRASS.lit} strokeWidth="2.4" />
        <path d={starPath(50, 67, 13, 5.6)} fill={TONES[1].base} strokeWidth="2.4" />
      </g>
      <path d="M31 54A22 22 0 0 1 44 43" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.55" />
      <path d="M71 78A24 24 0 0 1 56 91" stroke={BRASS.deep} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />
    </svg>
  )
}
