import { cn } from '@/lib/utils'
import { ink, type ArtProps } from './ink'

const PANES = [
  { x: 28, w: 14 },
  { x: 44, w: 14 },
  { x: 60, w: 14 },
  { x: 76, w: 12 },
] as const

export function Garage({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M2 90 Q50 84 98 90 L98 95 Q50 98 2 95Z" fill="#b9a27a" />
        <path d="M26 36 L22 30 H86 L90 36" fill="none" strokeWidth="2.6" />
        <rect x="58" y="22" width="16" height="9" rx="2" fill="#c8553a" />
        <rect x="40" y="24" width="14" height="7" rx="2" fill="#59a0c8" />
        <path d="M18 36 Q20 33 26 33 L90 33 Q96 33 96 39 L96 80 L4 80 L4 64 Q4 58 8 55 Z" fill="#fff4e0" />
        <path d="M4 64 H96 V80 H4Z" fill="#f08a24" stroke="none" />
        <path d="M4 72 H96 V80 H4Z" fill="#c9661a" stroke="none" />
        <path d="M18 36 Q20 33 26 33 L90 33 Q96 33 96 39 L96 80 L4 80 L4 64 Q4 58 8 55 Z" fill="none" />
        <path d="M4 64 H96" />
        <path d="M11 54 L19 39 Q20 38 22 38 L25 38 L25 54Z" fill="#8fd3e8" />
        {PANES.map((p) => (
          <rect key={p.x} x={p.x} y="38" width={p.w} height="16" rx="2" fill="#8fd3e8" />
        ))}
        <path d="M15 52 L21 41 M31 52 L36 40" stroke="#e8fbff" strokeWidth="2" />
        <path d="M44 58 H58 V80 H44Z" fill="none" strokeWidth="1.6" />
        <rect x="3" y="74" width="10" height="7" rx="2" fill="#6b6b6b" />
        <rect x="90" y="74" width="8" height="7" rx="2" fill="#6b6b6b" />
        <circle cx="9" cy="68" r="3" fill="#ffe27a" />
        <circle cx="26" cy="82" r="10" fill="#33231a" />
        <circle cx="26" cy="82" r="4.4" fill="#d6cfb8" />
        <circle cx="74" cy="82" r="10" fill="#33231a" />
        <circle cx="74" cy="82" r="4.4" fill="#d6cfb8" />
      </g>
      <g fill="none" stroke="#2450c4" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
        <path className="lm-garage-z1" d="M4 23 H11 L4 31 H11" />
        <path className="lm-garage-z2" d="M11 9 H20 L11 19 H20" />
        <path className="lm-garage-z3" d="M24 2 H35 L24 14 H35" />
      </g>
    </svg>
  )
}
