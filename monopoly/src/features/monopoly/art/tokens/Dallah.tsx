import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { Sticker } from './Sticker'

const BODY = 'M38 85C25 80 22 66 31 57C36 52 41 50 41 45L39 38H61L59 45C59 50 64 52 69 57C78 66 75 80 62 85Z'

const ART = (
  <>
    {/* the handle at its back */}
    <path d="M60 43C84 38 94 60 72 77" fill="none" strokeWidth={9} />
    <path d="M60 43C84 38 94 60 72 77" fill="none" stroke="#f3cf55" strokeWidth={4} />
    {/* the beak */}
    <path d="M30 71C21 62 18 50 17 40L9 27C17 27 24 29 28 33C29 42 34 50 42 54Z" fill="#d4a017" />
    <path d="M30 71C24 64 21 56 20 46C25 54 29 60 36 62Z" fill="#a67a0e" stroke="none" />
    <path d="M9 27C17 27 24 29 28 33L18 40Z" fill="#5c4208" strokeWidth={2} />
    {/* the foot */}
    <path d="M36 84H64L68 90Q68 92 66 92H34Q32 92 32 90Z" fill="#a67a0e" />
    {/* the belly and neck */}
    <path d={BODY} fill="#d4a017" />
    <path d="M62 85C68 82 72 76 72 70C72 64 68 60 63 56C67 66 64 78 52 85Z" fill="#a67a0e" stroke="none" />
    <path d="M36 60C31 65 30 72 34 78C36 72 38 66 42 61C41 58 38 58 36 60Z" fill="#f3cf55" stroke="none" />
    <path d="M36 80L41 76L46 80L50 76L54 80L59 76L64 80" fill="none" stroke="#7a5808" strokeWidth={2} />
    <path d="M41 45H59" fill="none" stroke="#7a5808" strokeWidth={2} />
    {/* the lid */}
    <path d="M36 38C36 24 64 24 64 38Z" fill="#e7bb2f" />
    <path d="M41 33C43 29 47 28 50 28" fill="none" stroke="#fbe58e" strokeWidth={2.2} />
    <path d="M36 38H64" fill="none" strokeWidth={4.5} />
    <path d="M46 26L54 26L52 19H48Z" fill="#a67a0e" strokeWidth={2} />
    <path d="M50 7C55 12 56 17 50 20.5C44 17 45 12 50 7Z" fill="#f3cf55" />
    {/* the face */}
    <g className="tk-blink">
      <circle cx={44} cy={63} r={3.4} fill="#2a1c10" stroke="none" />
      <circle cx={43} cy={62} r={1.1} fill="#fff" stroke="none" />
    </g>
    <g className="tk-blink">
      <circle cx={58} cy={63} r={3.4} fill="#2a1c10" stroke="none" />
      <circle cx={57} cy={62} r={1.1} fill="#fff" stroke="none" />
    </g>
    <path d="M47 68.5Q51 72.5 55 68.5" fill="none" strokeWidth={2.2} />
  </>
)

const STEAM = (
  <g className="tk-steam" fill="none" strokeLinecap="round">
    <path d="M14 20C9 16 19 11 14 5" stroke="#2a1c10" strokeWidth={6.5} />
    <path d="M14 20C9 16 19 11 14 5" stroke="#fff4d9" strokeWidth={3} />
  </g>
)

/** The brass dallah with its beak, leaning a little as if to pour. */
export function Dallah({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g className="tk-dallah-tip">
        <Sticker free={STEAM}>{ART}</Sticker>
      </g>
    </svg>
  )
}
