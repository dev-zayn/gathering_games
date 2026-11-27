import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P, str } from '../ink'
import { ring } from '../faces/geometry'

const PILLOW =
  'M19 13.6Q50 19.6 81 13.6Q87.4 12.6 86.4 19Q80.4 50 86.4 81Q87.4 87.4 81 86.4Q50 80.4 19 86.4Q12.6 87.4 13.6 81Q19.6 50 13.6 19Q12.6 12.6 19 13.6Z'

/** A tassel at (x, y) pointing along `deg` (0 is up), as path data for its fringe,
 *  its strands and its knob. */
const tassel = (x: number, y: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  const xy = (u: number, v: number) =>
    [Math.round((x + u * Math.cos(a) + v * Math.sin(a)) * 10) / 10, Math.round((y + u * Math.sin(a) - v * Math.cos(a)) * 10) / 10] as const
  const at = (u: number, v: number) => str`${xy(u, v)[0]} ${xy(u, v)[1]}`
  const [kx, ky] = xy(0, 5)
  return {
    fringe: `M${at(-2.2, 6)}L${at(-4.8, 15)}Q${at(0, 17.6)} ${at(4.8, 15)}L${at(2.2, 6)}Z`,
    strands: `M${at(-1.6, 9)}L${at(-2.4, 14.6)}M${at(1.6, 9)}L${at(2.4, 14.6)}`,
    knob: ring(kx, ky, 2.6),
  }
}
const TASSELS = [tassel(15.4, 15.4, -45), tassel(84.6, 15.4, 45), tassel(84.6, 84.6, 135), tassel(15.4, 84.6, -135)]
const FRINGES = TASSELS.map((t) => t.fringe).join('')
const STRANDS = TASSELS.map((t) => t.strands).join('')
const KNOBS = TASSELS.map((t) => t.knob).join('')

/** A square floor cushion (دوشك) seen from above, tassels at its corners and a
 *  stitched line inside: a seat round the rug. `color` is the seat's colour and
 *  `shade` a darker tone of it. */
export function Cushion({
  color,
  shade,
  className,
  style,
}: {
  color: string
  shade: string
  className?: string
  style?: CSSProperties
}) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        <path d={PILLOW} fill={P.ink} fillOpacity={0.3} stroke="none" transform="translate(0 4)" />
        <path d={FRINGES} fill={P.paper} strokeWidth={2.2} />
        <path d={STRANDS} fill="none" stroke={P.floorDeep} strokeWidth={1.4} />
        <path d={KNOBS} fill={shade} strokeWidth={2} />
        <path d={PILLOW} fill={shade} />
        <path d={PILLOW} fill={color} stroke="none" transform="translate(4.4 4.4) scale(0.88)" />
        <path
          d={PILLOW}
          fill="none"
          stroke={shade}
          strokeWidth={2.6}
          strokeDasharray="3.4 3.4"
          transform="translate(15 15) scale(0.7)"
        />
        <path d="M22 30Q22 22 30 22" fill="none" stroke={P.white} strokeOpacity={0.45} strokeWidth={3} />
        <path d="M50 50L44.6 44.6M50 50L55.4 44.6M50 50L55.4 55.4M50 50L44.6 55.4" fill="none" stroke={shade} strokeWidth={1.8} />
        <path d={ring(50, 50, 2.8)} fill={shade} strokeWidth={1.8} />
      </g>
    </svg>
  )
}
