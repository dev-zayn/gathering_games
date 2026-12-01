import { circle, star } from '../kit'
import { P } from '../palette'
import type { Spot } from './parts'

const RAGGED = [1, 0.7, 0.93, 0.62, 0.98, 0.76, 0.88, 0.6, 0.95, 0.72]
const HOLE = [1, 0.66, 0.9, 0.58, 0.84, 0.7, 0.96]

/** A wreck's burns: at each spot a ragged soot stain, a hole torn in it and the
 *  embers glowing at its heart. */
export function Scorch({ spots }: { spots: readonly Spot[] }) {
  return (
    <g stroke="none">
      {spots.map(([x, y, r], i) => {
        const turn = i * 37
        return (
          <g key={`${String(x)},${String(y)}`}>
            <path d={star(x, y, 10, RAGGED.map((k) => k * r * 1.5), RAGGED.map((k) => k * r * 1.05), turn)} fill={P.ink} opacity={0.5} />
            <path d={star(x, y, 7, HOLE.map((k) => k * r * 0.78), HOLE.map((k) => k * r * 0.5), turn + 20)} fill={P.wreckDeep} />
            <path d={star(x, y, 5, r * 0.56, r * 0.3, turn + 50)} fill={P.redDeep} />
            <path d={star(x, y, 5, r * 0.36, r * 0.2, turn + 14)} fill={P.red} />
            <path d={circle(x + r * 0.06, y + r * 0.04, r * 0.17)} fill={P.orange} />
            <path d={circle(x - r * 0.6, y - r * 0.55, r * 0.1)} fill={P.red} />
          </g>
        )
      })}
    </g>
  )
}
