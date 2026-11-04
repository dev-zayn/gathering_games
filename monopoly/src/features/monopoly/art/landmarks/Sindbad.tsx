import { cn } from '@/lib/utils'
import { Palm } from './Palm'
import { ink, fine, type ArtProps } from './ink'

const SCALLOPS = (y: number) => {
  let d = `M-24 ${String(y)}`
  for (let i = 0; i < 12; i++) d += ' q6 -6 12 0'
  return `${d} V100 H-24Z`
}

export function Sindbad({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M60 86 C64 70 90 66 100 76 L100 90 L60 90Z" fill="#f0d59a" />
        <path d="M60 86 C72 82 90 82 100 84 L100 90 L60 90Z" fill="#d9b070" stroke="none" />
        <path d="M60 86 C64 70 90 66 100 76" fill="none" />
        <Palm transform="translate(81 41) scale(.95)" height={32} weight={2.32} />
        <path className="lm-sindbad-waves-back" d={SCALLOPS(76)} fill="#59c3e8" />
      </g>
      <g {...ink}>
        <g className="lm-sindbad-ship">
          <path d="M34 66 L32 6" strokeWidth="3.6" stroke="#6e4322" />
          <path d="M40 2 C62 16 73 40 66 60 L14 62 C30 48 38 24 40 2Z" fill="#fff4d8" />
          <path d="M39 14 C50 22 58 28 65 36 L68 46 L25 53 C32 42 37 28 39 14Z" fill="#d8342c" stroke="none" />
          <path d="M37.6 27 C46 30 56 34 66.6 40 L68 46 L25 53 L30 45 C34 40 36 34 37.6 27Z" fill="#fff4d8" stroke="none" />
          <path d="M34 39 C45 41 55 44 68 49 L66 60 L14 62 C22 55 29 47 34 39Z" fill="#f08a24" stroke="none" />
          <path d="M30 50 C43 51 54 53 67 56 L66 60 L14 62 C20 58 25 54 30 50Z" fill="#fff4d8" stroke="none" />
          <path d="M40 2 C62 16 73 40 66 60 L14 62 C30 48 38 24 40 2Z" fill="none" />
          <path d="M4 62 C14 66 56 66 70 60 C70 72 60 84 44 84 H22 C12 84 6 74 4 62Z" fill="#a86c3c" />
          <path d="M7 72 C18 75 54 74 67 70 L63 76 C50 80 20 80 10 77Z" fill="#6e4322" stroke="none" />
          <path d="M4 62 C14 66 56 66 70 60 C70 72 60 84 44 84 H22 C12 84 6 74 4 62Z" fill="none" />
          <path d="M6 68 C20 71 52 70 69 66" {...fine} stroke="#6e4322" />
        </g>
        <path className="lm-sindbad-waves-front" d={SCALLOPS(86)} fill="#2f96c4" />
      </g>
    </svg>
  )
}
