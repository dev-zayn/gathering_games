import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { Sticker } from './Sticker'

const BODY = 'M12 50C16 32 38 21 56 25C68 28 76 38 81 47C76 58 68 67 54 71C38 75 16 68 12 50Z'

const ART = (
  <>
    {/* the wave it leaps from */}
    <g className="tk-fish-wave">
      <path d="M18 92C15 84 24 80 28 74C33 82 43 82 50 74C57 82 67 82 72 74C76 80 85 84 82 92Z" fill="#59c3e8" />
      <path d="M26 92C28 88 34 87 40 88C48 89 58 87 64 87C70 87 74 88 75 92Z" fill="#2a9fd6" stroke="none" />
    </g>
    <g className="tk-fish-body">
      <g transform="translate(0 2)">
        {/* tail */}
        <path className="tk-fish-tail" d="M74 45C80 36 86 29 92 26C90 36 89 42 87 48C89 54 90 62 91 70C84 66 79 58 74 51Z" fill="#1c7fb0" />
        {/* dorsal fin */}
        <path d="M32 29C38 15 56 11 70 26L62 30C52 25 42 26 32 29Z" fill="#1c7fb0" />
        <path d="M43 22L46 28M54 19L55 26" fill="none" stroke="#0f5478" strokeWidth={1.8} />
        {/* the body */}
        <path d={BODY} fill="#2a9fd6" />
        <path d="M14 56C22 66 44 72 60 66C68 62 74 56 78 52C74 60 66 67 54 71C38 75 20 69 14 56Z" fill="#9ae0f7" stroke="none" />
        {/* scales */}
        <path
          d="M46 34Q50 38 46 42M56 33Q60 37 56 41M66 38Q69 41 66 45M46 44Q50 48 46 52M56 43Q60 47 56 51M66 48Q69 51 66 55"
          fill="none"
          stroke="#176c98"
          strokeWidth={2}
        />
        {/* gill */}
        <path d="M37 32C42 42 42 54 36 63" fill="none" stroke="#176c98" strokeWidth={2.4} />
        {/* the pectoral fin */}
        <path className="tk-fish-fin" d="M45 55C52 52 59 57 56 65C50 66 44 62 45 55Z" fill="#f3c64a" />
        {/* the face */}
        <g className="tk-blink">
          <circle cx={26} cy={43} r={7} fill="#fff" />
          <circle cx={24} cy={44} r={3.6} fill="#2a1c10" stroke="none" />
          <circle cx={22.8} cy={42.6} r={1.2} fill="#fff" stroke="none" />
        </g>
        <path d="M14 53Q20 58 26 54" fill="none" />
        <path d="M17 56C15 60 12 60 11 58" fill="none" strokeWidth={2} />
      </g>
    </g>
  </>
)

const BUBBLES = (
  <g stroke="#2a1c10" strokeWidth={2} fill="#d7f3fc">
    <circle className="tk-fish-bubble" cx={13} cy={32} r={3.6} />
    <circle className="tk-fish-bubble tk-fish-bubble-late" cx={21} cy={20} r={2.6} />
  </g>
)

/** The carp of Dijla, on its way to the masgouf fire and not worried about it. */
export function Fish({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <Sticker free={BUBBLES}>{ART}</Sticker>
    </svg>
  )
}
