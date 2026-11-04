import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, str } from './ink'

// The flag is three hand-drawn frames, flipped in a loop: a real wave, opacity only.
const FRAMES = [
  { flag: 'M31 16C46 11 60 22 86 28C62 32 46 44 31 46Z', fold: 'M50 20C54 28 54 36 50 42C46 43 40 45 31 46C42 38 48 30 50 20Z' },
  { flag: 'M31 16C44 20 60 14 84 30C62 28 46 50 31 46Z', fold: 'M56 19C60 26 58 32 54 35C46 38 40 48 31 46C42 40 50 30 56 19Z' },
  { flag: 'M31 16C48 15 58 28 88 26C66 38 48 38 31 46Z', fold: 'M44 18C50 22 54 28 60 31C50 36 42 41 31 46C38 36 42 28 44 18Z' },
] as const

/** The owner's little flag on a pole planted at the foot of a tile. */
export function Pennant({ color, className, style }: { color: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {FRAMES.map((f, i) => (
          <g key={f.flag} className={str`pr-pennant-f pr-pennant-f${i + 1}`}>
            <path d={f.flag} fill={color} />
            <path d={f.fold} fill="#2a1c10" opacity={0.22} stroke="none" />
            <path d={f.flag} fill="none" />
          </g>
        ))}
        {/* the mound it is planted in */}
        <path d="M14 92C16 84 24 82 30 82C36 82 44 84 46 92Z" fill="#c99a55" />
        <path d="M22 88H24M34 87H36" fill="none" stroke="#8a5a34" strokeWidth={2.5} />
        {/* the pole */}
        <path d="M30 12V86" fill="none" strokeWidth={7} />
        <path d="M30 12V86" fill="none" stroke="#d29a5a" strokeWidth={3} />
        <circle cx={30} cy={9} r={4.5} fill="#ffd978" />
      </g>
    </svg>
  )
}
