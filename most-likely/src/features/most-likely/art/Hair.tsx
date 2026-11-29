import type { Look } from '../data/contestant-looks'
import { INK } from './palette'

const LINE = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

/** A contestant's hairdo or hat, on the head (viewBox 0 0 100 100, head at 50,46). */
export function Hair({ look }: { look: Look }) {
  const c = look.hairColour
  switch (look.hair) {
    case 'short':
      return <path d="M29 42 Q28 22 50 22 Q72 22 71 42 Q66 31 56 31 Q50 35 42 31 Q33 32 29 42 Z" fill={c} {...LINE} />
    case 'cap':
      return (
        <g {...LINE}>
          <path d="M29 40 Q28 20 50 20 Q72 20 71 40 Z" fill={look.hat} />
          <path d="M50 20 L50 40" fill="none" strokeWidth={1.6} />
          <circle cx={50} cy={20.5} r={2.2} fill={look.hat} strokeWidth={1.6} />
          <path d="M26 41 Q50 33 74 41 Q76 46 70 46 Q50 41 30 46 Q24 46 26 41 Z" fill={look.hat} />
        </g>
      )
    case 'curls':
      return (
        <g fill={c} {...LINE}>
          <path d="M27 46 Q20 36 28 28 Q30 16 42 18 Q50 11 58 18 Q70 16 72 28 Q80 36 73 46 Q70 34 60 33 Q50 38 40 33 Q30 34 27 46 Z" />
          <path d="M36 24 Q38 21 41 22 M54 21 Q57 19 60 22" fill="none" strokeWidth={1.6} />
        </g>
      )
    case 'beanie':
      return (
        <g {...LINE}>
          <circle cx={50} cy={15} r={5.5} fill={look.hat} />
          <path d="M28 40 Q27 18 50 18 Q73 18 72 40 Z" fill={look.hat} />
          <path d="M26 36 Q50 30 74 36 L74 43 Q50 37 26 43 Z" fill={look.hat} />
          <path d="M36 37 L36 41 M44 35 L44 39.5 M52 34.5 L52 39 M60 35 L60 39.5 M67 36.5 L67 41" fill="none" strokeWidth={1.4} />
        </g>
      )
    case 'quiff':
      return <path d="M29 42 Q27 26 38 21 Q48 12 64 16 Q74 20 71 42 Q68 30 60 29 Q46 31 38 28 Q32 33 29 42 Z" fill={c} {...LINE} />
    case 'headphones':
      return (
        <g {...LINE}>
          <path d="M29 42 Q28 23 50 23 Q72 23 71 42 Q64 32 50 33 Q36 32 29 42 Z" fill={c} />
          <path d="M26 48 Q24 18 50 17 Q76 18 74 48" fill="none" stroke={INK} strokeWidth={6} />
          <path d="M26 48 Q24 18 50 17 Q76 18 74 48" fill="none" stroke={look.hat} strokeWidth={3} />
          <rect x={20} y={42} width={10} height={15} rx={4} fill={look.hat} />
          <rect x={70} y={42} width={10} height={15} rx={4} fill={look.hat} />
        </g>
      )
    case 'bun':
      return (
        <g fill={c} {...LINE}>
          <circle cx={50} cy={16} r={8} />
          <path d="M29 44 Q29 24 50 23 Q71 24 71 44 Q66 32 50 31 Q34 32 29 44 Z" />
        </g>
      )
    case 'spiky':
      return <path d="M29 42 L27 28 L34 31 L35 19 L42 26 L47 15 L52 25 L59 16 L62 27 L70 21 L69 32 L74 30 L71 42 Q64 33 50 33 Q36 33 29 42 Z" fill={c} {...LINE} />
  }
}
