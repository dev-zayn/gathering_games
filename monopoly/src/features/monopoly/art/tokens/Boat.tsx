import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { Sticker } from './Sticker'

const HULL = 'M8 37C12 51 22 60 36 61H64C78 60 88 50 92 33C95 56 84 81 64 81H36C18 81 6 58 8 37Z'
const WAVE = 'M12 92C9 86 15 81 22 85C27 79 35 79 39 85C44 79 56 79 61 85C65 79 73 79 78 85C85 81 91 86 88 92Z'

const ART = (
  <>
    <g className="tk-boat-wave tk-boat-wave-back">
      <path d={WAVE} fill="#2a9fd6" transform="translate(0 -4)" />
    </g>
    <g className="tk-boat-rock">
      {/* the pole */}
      <path d="M67 66L79 8" fill="none" strokeWidth={7} />
      <path d="M67 66L79 8" fill="none" stroke="#d29a5a" strokeWidth={3} />
      {/* a bundle of marsh reeds, the boat's cargo */}
      <path d="M36 62L31 36M43 62L41 28M50 62L51 33M57 62L60 40" fill="none" strokeWidth={5.5} />
      <path d="M36 62L31 36M43 62L41 28M50 62L51 33M57 62L60 40" fill="none" stroke="#b9c95a" strokeWidth={2.2} />
      <ellipse cx={30.5} cy={33} rx={3} ry={5.5} fill="#8a5a34" strokeWidth={2} transform="rotate(-9 30.5 33)" />
      <ellipse cx={41} cy={26} rx={3} ry={5.5} fill="#8a5a34" strokeWidth={2} />
      <ellipse cx={51} cy={31} rx={3} ry={5.5} fill="#8a5a34" strokeWidth={2} transform="rotate(4 51 31)" />
      <ellipse cx={60} cy={38} rx={3} ry={5.5} fill="#8a5a34" strokeWidth={2} transform="rotate(9 60 38)" />
      <path d="M33 54Q46 58 60 54" fill="none" stroke="#f3c64a" strokeWidth={4} />
      {/* the hull */}
      <path d={HULL} fill="#7a4bd1" />
      <path d="M14 62C20 76 30 81 36 81H64C72 81 82 74 86 62C78 71 70 74 60 74H40C30 74 20 70 14 62Z" fill="#54309c" stroke="none" />
      <path d="M12 45C18 54 26 62 36 63H64C74 62 82 54 88 43" fill="none" stroke="#b392ef" strokeWidth={2.6} />
      {/* the painter's diamonds along the side */}
      <path d="M43 69L46.5 65.5L50 69L46.5 72.5ZM53 69L56.5 65.5L60 69L56.5 72.5ZM63 69L66.5 65.5L70 69L66.5 72.5Z" fill="#f3c64a" strokeWidth={1.6} />
      {/* the boat's painted eye and its smile */}
      <g className="tk-blink">
        <circle cx={27} cy={66} r={6.6} fill="#fff" />
        <circle cx={25} cy={67} r={3.4} fill="#2a1c10" stroke="none" />
        <circle cx={23.9} cy={65.7} r={1.2} fill="#fff" stroke="none" />
      </g>
      <path d="M31 75Q35 77.5 39 74" fill="none" strokeWidth={2.2} />
    </g>
    <g className="tk-boat-wave">
      <path d={WAVE} fill="#59c3e8" />
      <path d="M26 89H33M46 89.5H55M67 89H73" fill="none" stroke="#fff4d9" strokeWidth={2.2} />
    </g>
  </>
)

/** The mashhoof, the marsh's long reed boat, rocking with its pole and its reeds. */
export function Boat({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <Sticker>{ART}</Sticker>
    </svg>
  )
}
