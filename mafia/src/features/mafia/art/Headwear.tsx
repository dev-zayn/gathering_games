import type { Look } from '../data/suspect-looks'
import { OUTLINE } from './bust'
import { INK } from './palette'

interface Props {
  look: Look
  /** Hair falls behind the head; hats and fringes sit on it. */
  layer: 'back' | 'front'
}

/** A mugshot's hat or hair, drawn round the bust's head (viewBox 0 0 100 100). */
export function Headwear({ look, layer }: Props) {
  const { wear, hair } = look
  if (layer === 'back') {
    if (wear === 'bob') return <path d="M32 50 Q30 26 50 25 Q70 26 68 50 L69 64 Q60 66 58 60 L42 60 Q40 66 31 64 Z" fill={hair} stroke={INK} {...OUTLINE} />
    if (wear === 'waves') return <path d="M31 46 Q29 24 50 24 Q71 24 69 46 Q74 60 68 72 Q62 76 60 68 L40 68 Q38 76 32 72 Q26 60 31 46 Z" fill={hair} stroke={INK} {...OUTLINE} />
    if (wear === 'cloche') return <path d="M33 52 Q32 62 38 64 L62 64 Q68 62 67 52 Z" fill={hair} stroke={INK} {...OUTLINE} />
    return null
  }
  switch (wear) {
    case 'fedora':
      return (
        <g stroke={INK} {...OUTLINE} transform="rotate(-5 50 34)">
          <ellipse cx={50} cy={35} rx={25} ry={5} fill={look.coatShade} />
          <path d="M34 35 Q33 18 42 16 Q50 21 58 16 Q67 18 66 35 Z" fill={look.coatShade} />
          <path d="M34.3 29.5 Q50 32 65.7 29.5 L66 35 Q50 37.5 34 35 Z" fill={INK} />
        </g>
      )
    case 'cap':
      return (
        <g stroke={INK} {...OUTLINE}>
          <path d="M33.5 38 Q32 24 49 23 Q67 23 67.5 36 Q60 33 50 33 Q40 33 33.5 38 Z" fill={look.coat} />
          <path d="M32 38.5 Q50 30 68 36 Q70 40 64 41 Q50 38 36 42 Q31 42 32 38.5 Z" fill={look.coatShade} />
        </g>
      )
    case 'bob':
      return <path d="M35 42 Q36 29 50 28 Q64 29 65 42 Q58 35 50 38 Q42 35 35 42 Z" fill={hair} stroke={INK} {...OUTLINE} />
    case 'waves':
      return <path d="M34 44 Q35 28 50 28 Q65 28 66 44 Q60 33 52 35 Q46 40 34 44 Z" fill={hair} stroke={INK} {...OUTLINE} />
    case 'bald':
      return (
        <g>
          <path d="M35 46 Q34 40 37 37 M65 46 Q66 40 63 37" fill="none" stroke={hair} strokeWidth={3} strokeLinecap="round" />
          <path d="M43 54 Q50 51 57 54 Q50 56 43 54 Z" fill={hair} stroke={hair} strokeWidth={1.5} strokeLinejoin="round" />
          <path d="M42 33 Q46 30 50 30" fill="none" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={2} strokeLinecap="round" />
        </g>
      )
    case 'cloche':
      return (
        <g stroke={INK} {...OUTLINE}>
          <path d="M34 40 Q33 24 50 23 Q67 24 66 40 Z" fill={look.coat} />
          <path d="M28 44 Q30 38 34 38 Q50 35 66 38 Q70 38 72 44 Q50 40 28 44 Z" fill={look.coat} />
          <path d="M34.3 34 Q50 31 65.7 34 L66 38 Q50 35 34 38 Z" fill={look.coatShade} />
          <circle cx={62} cy={34.5} r={3} fill={look.wall} strokeWidth={2} />
        </g>
      )
    case 'slick':
      return (
        <g stroke={INK} {...OUTLINE}>
          <path d="M35 42 Q34 26 50 26 Q66 26 65 42 Q62 33 50 32 Q40 33 35 42 Z" fill={hair} />
          <circle cx={44} cy={46} r={4.4} fill="none" strokeWidth={2} />
          <circle cx={56} cy={46} r={4.4} fill="none" strokeWidth={2} />
          <path d="M48.4 46 L51.6 46" strokeWidth={2} />
        </g>
      )
    case 'beret':
      return (
        <g stroke={INK} {...OUTLINE}>
          <path d="M34 36 Q30 24 48 22 Q70 21 70 32 Q68 37 60 36 Q48 34 34 36 Z" fill={look.coatShade} />
          <path d="M49 22 L50 18" strokeWidth={2.5} />
        </g>
      )
  }
}
