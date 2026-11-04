import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { Sticker } from './Sticker'

// One frond pointing right from the crown at (50, 36); the rest are this one turned and mirrored.
const FROND = 'M50 36C58 20 78 16 91 37L84 35L83 43L76 36L74 44L68 36L65 43L60 36L56 41Z'
const VEIN = 'M54 34C62 27 74 26 85 35'
const MIRROR = 'translate(100 0) scale(-1 1)'

const DATES = (
  <>
    <path d="M0 0V8" fill="none" strokeWidth={2.2} />
    <g fill="#f08a24" strokeWidth={1.8}>
      <ellipse cx={-4.5} cy={10} rx={3.2} ry={4} />
      <ellipse cx={4.5} cy={10} rx={3.2} ry={4} />
      <ellipse cx={-2.5} cy={16} rx={3.2} ry={4} />
      <ellipse cx={3.5} cy={16.5} rx={3.2} ry={4} />
      <ellipse cx={0} cy={9} rx={3.2} ry={4} fill="#ffb04d" />
    </g>
  </>
)

const ART = (
  <>
    {/* the mound */}
    <path d="M26 92C28 84 40 82 50 82C60 82 72 84 74 92Z" fill="#c99a55" />
    {/* the trunk */}
    <path d="M41 36C43 56 41 74 35 88H65C59 74 57 56 59 36Z" fill="#a0683a" />
    <path d="M54 36C53 56 55 74 60 88H65C59 74 57 56 59 36Z" fill="#7b4c26" stroke="none" />
    <path
      d="M41 82L47 78L53 82L59 78"
      fill="none"
      stroke="#7b4c26"
      strokeWidth={2}
    />
    {/* the back fronds */}
    <g className="tk-palm-frond">
      <path d={FROND} fill="#157a41" transform="translate(50 36) rotate(-88) scale(0.7) translate(-50 -36)" />
    </g>
    <g className="tk-palm-frond tk-palm-frond-late">
      <path d={FROND} fill="#157a41" transform="rotate(-40 50 36)" />
      <path d={FROND} fill="#157a41" transform={`${MIRROR} rotate(-40 50 36)`} />
    </g>
    <g className="tk-palm-frond">
      <path d={FROND} fill="#157a41" transform="rotate(26 50 36)" />
      <path d={FROND} fill="#157a41" transform={`${MIRROR} rotate(26 50 36)`} />
    </g>
    {/* the dates hang on their stalks */}
    <g className="tk-palm-dates tk-palm-dates-l">
      <g transform="translate(40 36)">{DATES}</g>
    </g>
    <g className="tk-palm-dates tk-palm-dates-r">
      <g transform="translate(60 36)">{DATES}</g>
    </g>
    {/* the front fronds */}
    <g className="tk-palm-frond">
      <path d={FROND} fill="#1f9d55" transform="rotate(-14 50 36)" />
      <path d={VEIN} fill="none" stroke="#6fdc9c" strokeWidth={2.2} transform="rotate(-14 50 36)" />
    </g>
    <g className="tk-palm-frond tk-palm-frond-late">
      <path d={FROND} fill="#1f9d55" transform={`${MIRROR} rotate(-14 50 36)`} />
      <path d={VEIN} fill="none" stroke="#6fdc9c" strokeWidth={2.2} transform={`${MIRROR} rotate(-14 50 36)`} />
    </g>
        {/* the face on the trunk */}
    <g className="tk-blink">
      <circle cx={45} cy={67} r={3.2} fill="#2a1c10" stroke="none" />
      <circle cx={44.1} cy={66} r={1} fill="#fff" stroke="none" />
    </g>
    <g className="tk-blink">
      <circle cx={55} cy={67} r={3.2} fill="#2a1c10" stroke="none" />
      <circle cx={54.1} cy={66} r={1} fill="#fff" stroke="none" />
    </g>
    <path d="M47 72Q50 75.5 53 72" fill="none" strokeWidth={2.2} />
  </>
)

/** The date palm, standing through everything, its dates swinging. */
export function Palm({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <Sticker>{ART}</Sticker>
    </svg>
  )
}
