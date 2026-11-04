import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

const SHEETS = [
  { x: 14, y: 66, w: 56 },
  { x: 17, y: 62, w: 56 },
  { x: 13, y: 58, w: 58 },
  { x: 16, y: 54, w: 56 },
] as const

export function IncomeTax({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <rect x="8" y="78" width="84" height="16" fill="#8a5a34" />
        <rect x="20" y="82" width="26" height="9" rx="1" fill="#a86c3c" />
        <rect x="54" y="82" width="26" height="9" rx="1" fill="#a86c3c" />
        <path d="M33 85.5 V87.5 M67 85.5 V87.5" stroke="#f4c92f" strokeWidth="2.6" />
        <rect x="3" y="70" width="94" height="9" rx="2" fill="#c98c52" />
        {SHEETS.map((s) => (
          <rect key={s.y} x={s.x} y={s.y} width={s.w} height="5" rx="1" fill="#fff8e6" />
        ))}
        <path d="M20 54 L28 43 H66 L72 54Z" fill="#fff8e6" />
        <path d="M33 47 H48 M31 50.5 H44" {...fine} stroke="#a89878" />
        <ellipse cx="55" cy="48.5" rx="9" ry="3.8" fill="none" stroke="#d8342c" strokeWidth="2" />
        <path d="M76 56 H92 L90 70 H78Z" fill="#c8e6ea" />
        <path d="M77 60 H91 L89.8 69.5 H78.2Z" fill="#b5541f" stroke="none" />
        <path d="M76 56 H92 L90 70 H78Z" fill="none" />
        <rect x="72" y="69" width="24" height="3" rx="1.4" fill="#fff8e6" strokeWidth="1.6" />
        <g className="lm-incomeTax-stamp">
          <circle cx="46" cy="10" r="8" fill="#a86c3c" />
          <path d="M42 8 Q44 6 46 6" stroke="#d9a066" strokeWidth="2" fill="none" />
          <path d="M42 17 H50 L52 26 H40Z" fill="#8a5a34" />
          <rect x="28" y="25" width="36" height="9" rx="2" fill="#a86c3c" />
          <rect x="30" y="33.5" width="32" height="4.5" rx="1" fill="#d8342c" />
        </g>
      </g>
    </svg>
  )
}
