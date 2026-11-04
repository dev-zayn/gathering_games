import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { Sticker } from './Sticker'

const LEGS = 'M46 76V90M46 90H39M46 90H52M59 76V90M59 90H53M59 90H66'

const ART = (
  <>
    {/* legs, with the keeper's ring on one */}
    <path d={LEGS} fill="none" strokeWidth={6.5} />
    <path d={LEGS} fill="none" stroke="#f0694f" strokeWidth={2.6} />
    <path d="M43 83H49" fill="none" stroke="#f3c64a" strokeWidth={3.6} />
    {/* the tail, fanned, with its dark tip */}
    <path d="M62 60L88 60C92 66 92 74 87 80L60 78Z" fill="#e0559a" />
    <path d="M80 60H88C92 66 92 74 87 80L79 79.5C82 73 82 66 80 60Z" fill="#7d2356" />
    {/* the plump body */}
    <path d="M20 58C18 74 36 84 54 81C68 79 76 72 78 62C79 50 66 40 50 40C36 40 22 44 20 58Z" fill="#e0559a" />
    <path d="M22 66C28 76 42 82 54 81C60 80 66 78 70 74C56 77 38 76 22 66Z" fill="#f79cc5" stroke="none" />
    {/* the wing and its two bars */}
    <g className="tk-pigeon-wing">
      <path d="M43 52C52 44 70 46 82 62C74 72 56 75 46 68C40 64 39 56 43 52Z" fill="#b03a78" />
      <path d="M55 51C57 57 57 64 54 71M67 53C69 58 68 65 65 71" fill="none" stroke="#fff4d9" strokeWidth={3.2} />
    </g>
    {/* the head bobs on its ruff */}
    <g className="tk-pigeon-head">
      <path d="M21 42C22 37 44 34 47 40C50 47 46 56 36 58C28 59 19 50 21 42Z" fill="#2bb3b1" />
      <path d="M24 47C30 52 39 51 45 45" fill="none" stroke="#f3c64a" strokeWidth={2.6} />
      {/* the tuft */}
      <path d="M36 16C38 9 45 8 47 11C46 13 47 15 49 16C47 20 44 24 40 24Z" fill="#b03a78" />
      <circle cx={33} cy={28} r={15} fill="#e0559a" />
      <path d="M23 21C27 16 35 15 41 18C35 18 29 19 23 21Z" fill="#f79cc5" stroke="none" />
      {/* the beak */}
      <path d="M20 26L8 32L20 35Z" fill="#f3a53a" />
      <circle cx={20} cy={26} r={3} fill="#fff4d9" strokeWidth={1.8} />
      {/* the eye */}
      <g className="tk-blink">
        <circle cx={31} cy={27} r={6.4} fill="#fff" strokeWidth={2.2} />
        <circle cx={29.2} cy={27.8} r={3.4} fill="#2a1c10" stroke="none" />
        <circle cx={28.1} cy={26.5} r={1.2} fill="#fff" stroke="none" />
      </g>
    </g>
  </>
)

/** The keeper's pigeon from Baghdad's rooftops: ringed, proud, bobbing. */
export function Pigeon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <Sticker>{ART}</Sticker>
    </svg>
  )
}
