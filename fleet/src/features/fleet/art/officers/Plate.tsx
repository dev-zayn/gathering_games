import type { ReactNode } from 'react'
import { INK, num, rivet, star } from '../kit'
import { P } from '../palette'

const OUTER = 'M10 2H90Q98 2 98 10V90Q98 98 90 98H10Q2 98 2 90V10Q2 2 10 2Z'
const WINDOW = 'M14 8H86Q92 8 92 14V84H8V14Q8 8 14 8Z'
const GRID = Array.from({ length: 6 }, (_, i) => `M${num(8 + i * 14)} 8V84M8 ${num(12 + i * 14)}H92`).join('')
const RIVETS = [rivet(5.5, 5.5, 1.8), rivet(94.5, 5.5, 1.8), rivet(6.5, 91, 2), rivet(93.5, 91, 2)]

/** An officer's framed plate: a steel frame with rivets, a lit window ruled like a
 *  plotting chart in the officer's colour, the bust inside it (the frame drawn over
 *  it crops it), and the rank's stars on the frame's foot. */
export function Plate({ ground, stars, children }: { ground: string; stars: number; children: ReactNode }) {
  const pips = Array.from({ length: stars }, (_, i) => star(50 + (i - (stars - 1) / 2) * 13, 91.2, 5, 5.4, 2.3)).join('')
  return (
    <g {...INK}>
      <path d={WINDOW} fill={ground} stroke="none" />
      <path d={GRID} fill="none" stroke={P.ink} strokeWidth={1} opacity={0.22} />
      <path d="M8 8H92V30H8Z" fill={P.white} stroke="none" opacity={0.06} />
      <g transform="translate(50 92) scale(1.1) translate(-50 -92)">{children}</g>
      <path d={`${OUTER}${WINDOW}`} fill={P.steel} fillRule="evenodd" stroke="none" />
      <path d="M10 2H90Q96 2 97.6 6H2.4Q4 2 10 2Z" fill={P.steelLit} stroke="none" opacity={0.7} />
      <path d={WINDOW} fill="none" strokeWidth={2.4} />
      <path d={OUTER} fill="none" strokeWidth={3} />
      {RIVETS.map((r) => (
        <g key={r.d} stroke="none">
          <path d={r.d} fill={P.panelDeep} />
          <path d={r.lit} fill={P.steelLit} />
        </g>
      ))}
      <path d={pips} fill={P.yellow} strokeWidth={1.6} />
    </g>
  )
}
