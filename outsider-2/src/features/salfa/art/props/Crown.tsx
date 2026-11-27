import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from '../ink'
import { ring } from '../faces/geometry'

const BODY = 'M19 72L14 34L33 51L50 26L67 51L86 34L81 72Z'
const BAND = 'M18 66H82V79Q82 83 78 83H22Q18 83 18 79Z'

/** The winner's saffron crown, three gems on its band. */
export function Crown({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={BODY + BAND} fill={P.ink} transform="translate(0 4)" />
        <path d={BODY} fill={P.saffron} />
        <path d="M67 51L86 34L81 72H70Z" fill={P.saffronDeep} stroke="none" />
        <path d="M24 62L21.4 44" fill="none" stroke={P.saffronLit} strokeWidth={3} />
        <path d={ring(14, 32, 5) + ring(50, 23, 5.6) + ring(86, 32, 5)} fill={P.saffronLit} />
        <path d={BAND} fill={P.saffronDeep} />
        <path d={ring(32, 74.5, 3.6) + ring(68, 74.5, 3.6)} fill={P.pome} strokeWidth={2} />
        <path d="M50 69.6L54.4 74.5L50 79.4L45.6 74.5Z" fill={P.indigoLit} strokeWidth={2} />
      </g>
    </svg>
  )
}
