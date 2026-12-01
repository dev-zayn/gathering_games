import { around, circle, n, polar } from '../geom'
import { P } from '../palette'
import { FACE } from './frame'
import { SILENCE } from './layout'

const { x, y, r } = SILENCE

/** A lump of wax, its edge a little uneven where it was pressed. */
const LUMP = (() => {
  const wobble = [1, 0.93, 1.04, 0.96, 1.02, 0.9, 1.05, 0.97, 1, 0.92, 1.03, 0.95]
  const pts = wobble.map((k, i) => polar(x, y, r * k, i * 30))
  const mid = (i: number) => {
    const a = pts[i] ?? [x, y]
    const b = pts[(i + 1) % pts.length] ?? [x, y]
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as const
  }
  const start = mid(pts.length - 1)
  let d = `M${n(start[0])} ${n(start[1])}`
  pts.forEach((p, i) => {
    const m = mid(i)
    d += `Q${n(p[0])} ${n(p[1])} ${n(m[0])} ${n(m[1])}`
  })
  return `${d}Z`
})()

/** The stitched lips pressed into the wax: a line and the stitches across it. */
const LIPS = `M${n(x - 7)} ${n(y)}Q${n(x)} ${n(y + 2.4)} ${n(x + 7)} ${n(y)}`
const STITCHES = around(1, () => [-4.5, -1.5, 1.5, 4.5].map((dx) => `M${n(x + dx)} ${n(y - 2.6)}L${n(x + dx)} ${n(y + 3.6)}`).join(''))

/** A keeper's curse on a card: the face dimmed, a wax seal of silence pressed on it. */
export function SilenceSeal() {
  return (
    <g>
      <path d={FACE} fill={P.ink} fillOpacity={0.44} />
      <path d={LUMP} fill={P.clayDark} transform="translate(1.2 1.6)" />
      <path d={LUMP} fill={P.clay} stroke={P.clayDeep} strokeWidth={1.4} />
      <path d={circle(x, y, r - 4)} fill="none" stroke={P.clayDeep} strokeWidth={1.6} />
      <path d={`M${n(x - r + 4)} ${n(y - 3)}Q${n(x - r + 5)} ${n(y - r + 5)} ${n(x - 3)} ${n(y - r + 3.6)}`} fill="none" stroke={P.clayLit} strokeWidth={1.6} strokeLinecap="round" />
      <path d={LIPS} fill="none" stroke={P.clayDark} strokeWidth={1.8} strokeLinecap="round" />
      <path d={STITCHES} fill="none" stroke={P.clayDark} strokeWidth={1.3} strokeLinecap="round" />
    </g>
  )
}
