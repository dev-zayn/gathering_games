import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, str } from './ink'

const BOLTS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330] as const
const SPOKES = [0, 120, 240] as const

/** The bank's round vault door in steel and brass; its wheel slowly turns. */
export function Vault({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the frame */}
        <circle cx={50} cy={50} r={46} fill="#4a5360" />
        <path d="M14 32C22 16 36 8 50 8C64 8 78 16 86 32" fill="none" stroke="#8d9aa8" strokeWidth={3} />
        {/* the brass ring and its bolts */}
        <circle cx={50} cy={50} r={38} fill="#e3b23c" />
        <path d="M21 36C27 24 38 17 50 17C62 17 73 24 79 36" fill="none" stroke="#ffd978" strokeWidth={2.5} />
        {BOLTS.map((a) => (
          <circle key={a} cx={50} cy={8} r={2.6} fill="#c2ccd6" strokeWidth={1.8} transform={str`rotate(${a} 50 50) translate(0 4.5)`} />
        ))}
        {/* the door */}
        <circle cx={50} cy={50} r={30} fill="#aeb8c4" />
        <path d="M50 80A30 30 0 0 0 80 50A30 30 0 0 0 76 35C76 58 62 76 36 76.5A30 30 0 0 0 50 80Z" fill="#7c8896" stroke="none" />
        <circle cx={50} cy={50} r={30} fill="none" />
        <circle cx={50} cy={50} r={21} fill="#8d9aa8" strokeWidth={2} />
        {/* the wheel */}
        <g className="pr-vault-wheel">
          {SPOKES.map((a) => (
            <g key={a} transform={str`rotate(${a} 50 50)`}>
              <path d="M50 50V29" fill="none" strokeWidth={7} />
              <path d="M50 50V29" fill="none" stroke="#ffd978" strokeWidth={3} />
              <circle cx={50} cy={27} r={4.6} fill="#e3b23c" />
            </g>
          ))}
          <circle cx={50} cy={50} r={8.5} fill="#e3b23c" />
          <circle cx={50} cy={50} r={3.2} fill="#8d6418" strokeWidth={2} />
        </g>
      </g>
    </svg>
  )
}
