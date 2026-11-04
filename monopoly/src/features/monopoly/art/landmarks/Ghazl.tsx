import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

// Voussoir joints of the arch, from its centre at (50, 46).
const JOINTS = Array.from({ length: 11 }, (_, i) => {
  const a = Math.PI + ((i + 1) / 12) * Math.PI
  const p = (r: number) => [(50 + r * Math.cos(a)).toFixed(1), (46 + r * Math.sin(a)).toFixed(1)].join(' ')
  return `M${p(25)} L${p(43)}`
}).join(' ')

const COURSES = 'M7 56 H26 M74 56 H93 M7 66 H26 M74 66 H93 M7 76 H26 M74 76 H93 M7 86 H26 M74 86 H93 M15 46 V56 M85 46 V56 M18 56 V66 M82 56 V66 M13 66 V76 M87 66 V76 M18 76 V86 M82 76 V86 M13 86 V96 M87 86 V96'
const BIRD = 'M-9 2 C-9 -5 -3 -7 2 -6 C8 -5 13 0 19 5 L8 7 C2 9 -7 8 -9 2Z'

export function Ghazl({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M26 96 V48 C26 32 36 22 50 22 C64 22 74 32 74 48 V96Z" fill="#33231a" />
        <path d="M6 96 V44 C6 20 26 3 50 3 C74 3 94 20 94 44 V96 H74 V47 C74 31 64 22 50 22 C36 22 26 31 26 47 V96Z" fill="#c67f49" />
        <path d="M94 44 V96 H86 V46 C86 28 72 12 52 8 C76 8 94 22 94 44Z" fill="#a0602f" stroke="none" />
        <path d={JOINTS} {...fine} stroke="#6e4322" />
        <path d={COURSES} {...fine} stroke="#6e4322" />
        <path d="M6 96 V44 C6 20 26 3 50 3 C74 3 94 20 94 44 V96 H74 V47 C74 31 64 22 50 22 C36 22 26 31 26 47 V96Z" fill="none" />
        <rect x="22" y="77" width="56" height="19" rx="2" fill="#a86c3c" />
        <path d="M22 84 H78" {...fine} stroke="#6e4322" />
        <rect x="19" y="74" width="62" height="6" rx="2" fill="#d9a066" />
        <path d="M29 74 V56 C29 42 51 42 51 56 V74" fill="#5b4332" />
        <g transform="translate(40 66) scale(.72)">
          <path d={BIRD} fill="#f3f0ea" strokeWidth="1.8" />
          <circle cx="-8" cy="-5" r="5" fill="#f3f0ea" strokeWidth="1.8" />
          <path d="M-13 -5 L-17 -4 L-13 -3Z" fill="#f08a24" strokeWidth="1" />
          <path d="M-3 -2 C2 -3 8 0 11 5 C5 6 -2 5 -3 -2Z" fill="#b9c2d0" strokeWidth="1.4" />
          <circle cx="-9" cy="-6" r="1.1" fill="#2a1c10" stroke="none" />
        </g>
        <path d="M34.5 74 V47 M40 74 V45 M45.5 74 V47 M29 60 H51" fill="none" stroke="#f4c92f" strokeWidth="1.8" />
        <path d="M29 74 V56 C29 42 51 42 51 56 V74" fill="none" stroke="#f4c92f" strokeWidth="2.6" />
        <path d="M40 45 V38" stroke="#f4c92f" strokeWidth="2.6" />
        <g transform="translate(64 65) scale(-.7 .7)">
          <path d="M-5 8 V13 M1 8 V13" stroke="#d8342c" strokeWidth="1.8" />
          <path d={BIRD} fill="#9fb0c4" strokeWidth="1.9" />
          <circle cx="-8" cy="-5" r="5" fill="#5f7fa8" strokeWidth="1.9" />
          <path d="M-13 -5 L-17 -4 L-13 -3Z" fill="#f08a24" strokeWidth="1" />
          <circle cx="-9" cy="-6" r="1.2" fill="#2a1c10" stroke="none" />
        </g>
        <g className="lm-ghazl-flyer">
          <g transform="translate(62 36)">
            <path d="M-8 3 C-5 -3 3 -4 8 0 L18 -1 L12 6 C6 10 -4 8 -8 3Z" fill="#fff8e6" strokeWidth="2" />
            <circle cx="-9" cy="0" r="4.6" fill="#fff8e6" strokeWidth="2" />
            <path d="M-13 0 L-17 1 L-13 2Z" fill="#f08a24" strokeWidth="1" />
            <circle cx="-10" cy="-1" r="1.1" fill="#2a1c10" stroke="none" />
            <path className="lm-ghazl-wing" d="M-3 1 C-6 -8 -2 -15 8 -17 C9 -9 7 -3 4 2Z" fill="#fff8e6" strokeWidth="2" />
          </g>
        </g>
        <g transform="translate(29 9) scale(.8)">
          <path d={BIRD} fill="#f3f0ea" strokeWidth="2.4" />
          <circle cx="-8" cy="-5" r="5" fill="#f3f0ea" strokeWidth="2.4" />
          <path d="M-13 -5 L-17 -4 L-13 -3Z" fill="#f08a24" strokeWidth="1.2" />
          <circle cx="-9" cy="-6" r="1.2" fill="#2a1c10" stroke="none" />
        </g>
      </g>
    </svg>
  )
}
