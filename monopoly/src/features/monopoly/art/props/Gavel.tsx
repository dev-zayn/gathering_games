import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

/** The auctioneer's hammer in wood and brass. Rotate it about the brass pin at (75, 80):
 *  `transform-origin: 75% 80%`. Drawn raised, head at the upper left. */
export function Gavel({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK} transform="rotate(-45 75 80)">
        {/* the handle */}
        <path d="M71.5 24H78.5L80 92Q80 96 75 96Q70 96 70 92Z" fill="#a0683a" />
        <path d="M75.5 24H78.5L80 92Q80 96 75 96Z" fill="#7b4c26" stroke="none" />
        <path d="M71.5 24H78.5L80 92Q80 96 75 96Q70 96 70 92Z" fill="none" />
        <path d="M70.5 66H79.5V71H70.5Z" fill="#e3b23c" strokeWidth={2} />
        {/* the head */}
        <path d="M51 7H99Q102 7 102 10V26Q102 29 99 29H51Q48 29 48 26V10Q48 7 51 7Z" fill="#b57a45" />
        <path d="M49 21H101V26Q101 29 98 29H52Q49 29 49 26Z" fill="#7b4c26" stroke="none" />
        <path d="M60 12H90" fill="none" stroke="#e8c090" strokeWidth={3} />
        {/* the brass bands and faces */}
        <path d="M54 6H61V30H54ZM89 6H96V30H89Z" fill="#e3b23c" />
        <path d="M57 9V20M92 9V20" fill="none" stroke="#ffd978" strokeWidth={2} />
        <path d="M45 9Q45 7 47 7H49V29H47Q45 29 45 27ZM101 7H103Q105 7 105 9V27Q105 29 103 29H101Z" fill="#8d6418" />
        {/* the pivot pin */}
        <circle cx={75} cy={80} r={3.8} fill="#ffd978" strokeWidth={2} />
        <circle cx={75} cy={80} r={0.9} fill="#2a1c10" stroke="none" />
      </g>
    </svg>
  )
}
