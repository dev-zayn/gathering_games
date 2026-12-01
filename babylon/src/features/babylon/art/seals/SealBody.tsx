import { ellipse, n } from '../geom'
import type { Stone } from './stones'

// The cylinder, seen from the side and a little above: x 17–83, its ends' ellipses
// centred at y 11 (top) and y 89 (bottom).
const L = 17
const R = 83
const RX = (R - L) / 2
const RY = 6.5
const TOP = 11
const BOTTOM = 89
const CX = (L + R) / 2

/** Where the front of the ellipse at height `y` is, at x. */
const front = (x: number, y: number) => y + RY * Math.sqrt(Math.max(0, 1 - ((x - CX) / RX) ** 2))

/** The side's outline: down the left, round the bottom's front, up the right. */
const SIDE = `M${String(L)} ${String(TOP)}V${String(BOTTOM)}A${String(RX)} ${String(RY)} 0 0 0 ${String(R)} ${String(BOTTOM)}V${String(TOP)}Z`

/** A vertical band of the side from x0 to x1, its foot on the bottom's curve. */
const strip = (x0: number, x1: number) =>
  `M${n(x0)} ${String(TOP)}H${n(x1)}V${n(front(x1, BOTTOM))}A${String(RX)} ${String(RY)} 0 0 1 ${n(x0)} ${n(front(x0, BOTTOM))}Z`

/** A ring of the side between heights y0 and y1 (a gold cap's band). */
const band = (y0: number, y1: number) =>
  `M${String(L)} ${n(y0)}V${n(y1)}A${String(RX)} ${String(RY)} 0 0 0 ${String(R)} ${n(y1)}V${n(y0)}A${String(RX)} ${String(RY)} 0 0 1 ${String(L)} ${n(y0)}Z`

const LIT = strip(21.5, 28.5)
const SHADE = strip(67, R)
const SHADE_DEEP = strip(77.5, R)
const CAP = ellipse(CX, TOP, RX, RY)
const HOLE = ellipse(CX, TOP, 6, 2.2)

/** The seal's stone: the side with its lit and shade bands, gold bands on a rare
 *  stone's ends, the top's face and the hole drilled through for the string. */
export function SealBody({ stone }: { stone: Stone }) {
  const caps = stone.band
  return (
    <g strokeLinejoin="round">
      <path d={SIDE} fill={stone.body} stroke={stone.line} strokeWidth={3.2} />
      <path d={LIT} fill={stone.lit} />
      <path d={SHADE} fill={stone.shade} />
      {stone.dim > 0 && <path d={SHADE} fill={stone.line} opacity={stone.dim} />}
      <path d={SHADE_DEEP} fill={stone.line} opacity={0.35} />
      {caps && (
        <g>
          <path d={band(TOP, TOP + 7)} fill={caps.base} />
          <path d={band(BOTTOM - 7, BOTTOM)} fill={caps.base} />
          <path d={band(BOTTOM - 7, BOTTOM - 5.4)} fill={caps.lit} />
          <path d={band(TOP + 5.4, TOP + 7)} fill={caps.shade} />
          <path d={band(BOTTOM - 7, BOTTOM)} fill="none" stroke={caps.line} strokeWidth={1.6} />
          <path d={band(TOP, TOP + 7)} fill="none" stroke={caps.line} strokeWidth={1.6} />
        </g>
      )}
      <path d={SIDE} fill="none" stroke={stone.line} strokeWidth={3.2} />
      <path d={CAP} fill={stone.cap} stroke={stone.line} strokeWidth={2.6} />
      <path d={HOLE} fill={stone.line} />
    </g>
  )
}
