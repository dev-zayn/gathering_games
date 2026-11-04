import { cn } from '@/lib/utils'
import { Palm } from './Palm'
import { ink, fine, type ArtProps } from './ink'

export function Shatt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <Palm transform="translate(32 19) scale(.62)" height={34} weight={3.4} />
        <Palm transform="translate(68 21) scale(.62)" height={30} weight={3.4} />
        <Palm transform="translate(50 17) scale(.72)" height={32} weight={3} />
        <path d="M0 40 C16 34 34 38 50 36 C66 34 84 38 100 34 L100 48 H0Z" fill="#7fae4a" />
        <path d="M0 42 C24 44 76 44 100 41 L100 82 C76 84 24 80 0 84Z" fill="#59c3e8" />
        <path d="M0 42 C24 44 76 44 100 41 L100 50 C74 52 26 52 0 51Z" fill="#8fdcf2" stroke="none" />
        <path d="M0 74 C24 74 76 76 100 72 L100 82 C76 84 24 80 0 84Z" fill="#2f96c4" stroke="none" />
        <path d="M0 42 C24 44 76 44 100 41" fill="none" />
      </g>
      <g fill="none" stroke="#e8fbff" strokeWidth="2.2" strokeLinecap="round">
        <path d="M8 60 q3 -2.4 6 0 q3 2.4 6 0" />
        <path d="M76 56 q3 -2.4 6 0 q3 2.4 6 0" />
        <path d="M30 76 q3 -2.4 6 0 q3 2.4 6 0" />
      </g>
      <g {...ink}>
        <g className="lm-shatt-ship">
          <rect x="53" y="42" width="7" height="11" fill="#d8342c" />
          <rect x="53" y="46" width="7" height="3" fill="#fff8e6" strokeWidth="1.2" />
          <rect x="36" y="49" width="30" height="13" rx="1.6" fill="#fff8e6" />
          <path d="M41 53.5 H45 M49 53.5 H53 M57 53.5 H61" stroke="#2450c4" strokeWidth="3" strokeLinecap="butt" />
          <path d="M24 60 H78 L72 71 Q71 73 68 73 H34 Q31 73 30 71Z" fill="#33526b" />
          <path d="M27 65 H75" stroke="#d8342c" strokeWidth="2.6" />
          <path d="M24 74 C34 77 68 77 78 74" {...fine} stroke="#e8fbff" strokeWidth="2.2" />
        </g>
        <path d="M0 84 C20 80 76 82 100 80 L100 100 H0Z" fill="#a8c25a" />
        <path d="M0 92 C24 89 76 90 100 89 L100 100 H0Z" fill="#7fae4a" stroke="none" />
        <path d="M0 84 C20 80 76 82 100 80" fill="none" />
        <Palm transform="translate(14 26)" height={66} crown="lm-shatt-crown" />
        <Palm transform="translate(87 22) scale(.94)" height={74} weight={2.34} crown="lm-shatt-crown" />
      </g>
    </svg>
  )
}
