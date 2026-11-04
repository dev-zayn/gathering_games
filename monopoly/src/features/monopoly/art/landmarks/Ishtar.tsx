import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

const BULL = 'M-10 -2 L-8 -5 L4 -5 L6 -8 L5 -11 L8 -9 L11 -11 L10.5 -7 L11.5 -3 L8 -2 L7 0 L7 7 L4.5 7 L4 2 L-5 2 L-5.5 7 L-8 7 L-8 2 L-10 0 L-12 3 L-12 -1Z'
const DRAGON = 'M-11 -5 C-9 0 -8 -2 -6 -2 L2 -2 L4 -9 L7 -12 L12 -11 L8 -9 L8 0 L7 7 L4.6 7 L4 2 L-4 2 L-4.5 7 L-7 7 L-7.4 2 C-10 2 -13 -1 -11 -5Z'
const STEPS = (x: number, y: number, w: number) => `M${String(x)} ${String(y)} v-3.6 h${String(w * 0.2)} v-3.6 h${String(w * 0.6)} v3.6 h${String(w * 0.2)} v3.6Z`
const TOWER_MERLONS = [5, 13.5, 22, 69.5, 78, 86.5] as const
const CENTRE_MERLONS = [32, 40, 48, 56, 64] as const
const BEASTS = [
  { x: 17.5, y: 37, d: BULL, flip: false },
  { x: 17.5, y: 58, d: DRAGON, flip: false },
  { x: 17.5, y: 79, d: BULL, flip: false },
  { x: 82.5, y: 37, d: BULL, flip: true },
  { x: 82.5, y: 58, d: DRAGON, flip: true },
  { x: 82.5, y: 79, d: BULL, flip: true },
] as const
const COURSES = [24, 30, 45, 51, 66, 72, 87] as const

export function Ishtar({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        {CENTRE_MERLONS.map((x) => <path key={x} d={STEPS(x, 25, 6)} fill="#fff4d8" strokeWidth="1.6" />)}
        {TOWER_MERLONS.map((x) => <path key={x} d={STEPS(x, 13, 7.6)} fill="#fff4d8" strokeWidth="1.6" />)}
        <rect x="28" y="25" width="44" height="72" fill="#1f46b4" />
        <rect x="4" y="13" width="26.5" height="84" fill="#2450c4" />
        <rect x="69.5" y="13" width="26.5" height="84" fill="#2450c4" />
        <rect x="24" y="13" width="6.5" height="84" fill="#163285" stroke="none" />
        <rect x="89.5" y="13" width="6.5" height="84" fill="#163285" stroke="none" />
        <rect x="5" y="14" width="5" height="82" fill="#4a78e0" stroke="none" />
        <rect x="70.5" y="14" width="5" height="82" fill="#4a78e0" stroke="none" />
        {COURSES.map((y) => <path key={y} d={`M4 ${String(y)} H96`} {...fine} stroke="#12296e" strokeWidth="1" />)}
        <rect x="4" y="13" width="26.5" height="84" fill="none" />
        <rect x="69.5" y="13" width="26.5" height="84" fill="none" />
        <rect x="3" y="17" width="28.5" height="5" fill="#f4c92f" strokeWidth="1.6" />
        <rect x="68.5" y="17" width="28.5" height="5" fill="#f4c92f" strokeWidth="1.6" />
        <rect x="30.5" y="28" width="39" height="4.4" fill="#f4c92f" strokeWidth="1.6" />
        <path d="M10 19.5 h0 M17.5 19.5 h0 M25 19.5 h0 M75 19.5 h0 M82.5 19.5 h0 M90 19.5 h0 M38 30.2 h0 M50 30.2 h0 M62 30.2 h0" stroke="#fff8e6" strokeWidth="2.4" />
        {BEASTS.map((b) => (
          <path key={`${String(b.x)}-${String(b.y)}`} d={b.d} transform={`translate(${String(b.x)} ${String(b.y)}) scale(${b.flip ? '-.92' : '.92'} .92)`} fill="#f4c92f" strokeWidth="1.1" />
        ))}
        <path d="M34 97 V58 C34 44 42 38 50 38 C58 38 66 44 66 58 V97Z" fill="#f4c92f" />
        <path d="M39.5 97 V58 C39.5 49 44 44 50 44 C56 44 60.5 49 60.5 58 V97Z" fill="#12204f" />
        <path d="M60.5 58 V97 H55 V60 C55 54 53 47 50 44 C56 44 60.5 49 60.5 58Z" fill="#0a1436" stroke="none" />
        <path d="M2 97 H98" strokeWidth="2.6" />
      </g>
      <g fill="#fff8d8" stroke="#2a1c10" strokeWidth="1" strokeLinejoin="round">
        <path className="lm-ishtar-glint1" d="M13 26 L14.6 31 L20 32.6 L14.6 34.2 L13 39 L11.4 34.2 L6 32.6 L11.4 31Z" />
        <path className="lm-ishtar-glint2" d="M58 34 L59.4 38.6 L64 40 L59.4 41.4 L58 46 L56.6 41.4 L52 40 L56.6 38.6Z" />
        <path className="lm-ishtar-glint3" d="M88 66 L89.4 70.6 L94 72 L89.4 73.4 L88 78 L86.6 73.4 L82 72 L86.6 70.6Z" />
      </g>
    </svg>
  )
}
