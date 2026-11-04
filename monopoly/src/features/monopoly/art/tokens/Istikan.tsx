import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { Sticker } from './Sticker'

const GLASS = 'M29 30C30 44 38 50 38 59C38 64 32 67 32 74C32 80 38 83 44 83H56C62 83 68 80 68 74C68 67 62 64 62 59C62 50 70 44 71 30Z'
const TEA = 'M31.5 38C33 46 40 51 40 59C40 64 34.5 67 34.5 74C34.5 78.5 39 81 44 81H56C61 81 65.5 78.5 65.5 74C65.5 67 60 64 60 59C60 51 67 46 68.5 38Z'

const ART = (
  <>
    {/* the saucer */}
    <path d="M14 83Q18 92 32 92H68Q82 92 86 83Z" fill="#a35c10" />
    <ellipse cx={50} cy={83} rx={37} ry={7} fill="#c9791d" />
    <ellipse cx={50} cy={82} rx={27} ry={3.8} fill="#e8a34a" stroke="none" />
    <path d="M18 85.5L19 85.9M26 88L27 88.2M73 88L74 87.8M81 85.9L82 85.5" fill="none" stroke="#fff4d9" strokeWidth={2.4} />
    {/* the spoon stands in the glass */}
    <g className="tk-istikan-spoon">
      <path d="M61 43L79 13" fill="none" strokeWidth={6.5} />
      <path d="M61 43L79 13" fill="none" stroke="#f2e2b0" strokeWidth={2.6} />
      <circle cx={80} cy={11} r={3.8} fill="#f3c64a" strokeWidth={2.2} />
    </g>
    {/* the glass */}
    <path d={GLASS} fill="#fff3d0" />
    <path d={TEA} fill="#c9791d" stroke="none" />
    <path d="M31.5 38C33 46 40 51 40 59C40 64 34.5 67 34.5 74C34.5 77 36 79 39 80C38 72 44 68 45 60C46 52 41 44 39 38Z" fill="#eda548" stroke="none" />
    <path d="M60 59C60 64 65.5 67 65.5 74C65.5 77 63.5 79.5 60 80.5C63 74 57 68 56 60C55 52 60 44 62 38H68.5C67 46 60 51 60 59Z" fill="#a35c10" stroke="none" />
    <ellipse cx={50} cy={38} rx={18.5} ry={3.2} fill="#8e4f0d" stroke="none" />
    <path d="M33.5 39.5Q50 43.5 66.5 39.5" fill="none" stroke="#f6c070" strokeWidth={1.8} />
    <path d={GLASS} fill="none" />
    <ellipse cx={50} cy={30} rx={21} ry={4.2} fill="#fff9e8" />
    <path d="M30.5 31.5Q50 37 69.5 31.5" fill="none" stroke="#e3b23c" strokeWidth={2} />
    {/* the face */}
    <g className="tk-blink">
      <circle cx={43.5} cy={50} r={3} fill="#2a1c10" stroke="none" />
      <circle cx={42.7} cy={49} r={1} fill="#fff" stroke="none" />
    </g>
    <g className="tk-blink">
      <circle cx={56.5} cy={50} r={3} fill="#2a1c10" stroke="none" />
      <circle cx={55.7} cy={49} r={1} fill="#fff" stroke="none" />
    </g>
    <path d="M46 55.5Q50 59.5 54 55.5" fill="none" strokeWidth={2.2} />
  </>
)

const STEAM = (
  <g fill="none" strokeLinecap="round">
    <g className="tk-steam">
      <path d="M40 23C34 18 46 14 40 7" stroke="#2a1c10" strokeWidth={6.5} />
      <path d="M40 23C34 18 46 14 40 7" stroke="#fff4d9" strokeWidth={3} />
    </g>
    <g className="tk-steam tk-steam-late">
      <path d="M56 22C51 17 62 13 57 6" stroke="#2a1c10" strokeWidth={6.5} />
      <path d="M56 22C51 17 62 13 57 6" stroke="#fff4d9" strokeWidth={3} />
    </g>
  </g>
)

/** The istikan on its saucer: waisted glass, amber tea, a clinking spoon. */
export function Istikan({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <Sticker free={STEAM}>{ART}</Sticker>
    </svg>
  )
}
