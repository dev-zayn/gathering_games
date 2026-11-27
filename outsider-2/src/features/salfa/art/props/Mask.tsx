import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from '../ink'

const SHAPE =
  'M3.6 13.6Q15 23 29.4 12.4Q41 5.4 50 13.4Q59 5.4 70.6 12.4Q85 23 96.4 13.6Q98.4 30 87 38.4Q75 46.6 61 39Q55 35.4 50 38.6Q45 35.4 39 39Q25 46.6 13 38.4Q1.6 30 3.6 13.6Z'
const HOLES =
  'M24.6 24.6Q27.6 18.8 34.4 19.2Q41.4 19.8 43.4 25.6Q38.6 30.6 32.6 30.4Q26.4 30 24.6 24.6Z' +
  'M75.4 24.6Q72.4 18.8 65.6 19.2Q58.6 19.8 56.6 25.6Q61.4 30.6 67.4 30.4Q73.6 30 75.4 24.6Z'

/** The outsider's masquerade mask, to lay over a face's eyes at the unmasking. Its
 *  holes sit at (34, 25) and (66, 25): over a `Face` it covers x 22–78, y 31–59 of the
 *  face's box (left 22%, top 31%, width 56%), the holes on the eyes. */
export function Mask({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 50" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={SHAPE + HOLES} fill={P.pomeDeep} fillRule="evenodd" transform="translate(0 2.6)" />
        <path d={SHAPE + HOLES} fill={P.pome} fillRule="evenodd" />
        <path d={HOLES} fill="none" stroke={P.saffron} strokeWidth={1.8} transform="translate(50 25) scale(1.16) translate(-50 -25)" />
        <path d="M9.6 19.6Q17 22.6 25 16.6" fill="none" stroke={P.pomeLit} strokeWidth={2.6} />
        <path d="M50 12.4L53 16.4L50 20.4L47 16.4Z" fill={P.saffron} strokeWidth={1.8} />
      </g>
    </svg>
  )
}
