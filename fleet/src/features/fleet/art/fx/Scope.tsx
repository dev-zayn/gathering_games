import { arc, circle, num, polar, wedge } from '../kit'
import { P } from '../palette'

/** The sweep's afterglow: slices fading out behind its leading edge. */
const TRAIL = 9
const SPAN = 72

/** A radar's glass at (cx, cy), radius r: range rings, a cross, bearing ticks, a few
 *  echoes, and the sweep with its fading trail. The sweep turns only under `.live`
 *  (art.css), about its own centre (a clear disc gives its box the glass's size). */
export function Scope({ cx, cy, r, blips = [] }: { cx: number; cy: number; r: number; blips?: readonly (readonly [deg: number, at: number])[] }) {
  const ticks = Array.from({ length: 36 }, (_, i) => {
    const deg = i * 10
    const [x0, y0] = polar(cx, cy, r * (i % 3 === 0 ? 0.88 : 0.93), deg)
    const [x1, y1] = polar(cx, cy, r * 0.98, deg)
    return `M${num(x0)} ${num(y0)}L${num(x1)} ${num(y1)}`
  }).join('')
  const rings = [0.33, 0.66].map((k) => circle(cx, cy, r * k)).join('')
  const thin = Math.max(1, r * 0.03)
  return (
    <g stroke="none">
      <path d={circle(cx, cy, r)} fill={P.glass} />
      <path d={rings} fill="none" stroke={P.radarDeep} strokeWidth={thin} />
      <path d={`M${num(cx - r)} ${num(cy)}H${num(cx + r)}M${num(cx)} ${num(cy - r)}V${num(cy + r)}`} stroke={P.radarDeep} strokeWidth={thin} />
      <path d={ticks} stroke={P.radar} strokeWidth={thin} opacity={0.7} />
      <g className="radar-sweep">
        <path d={circle(cx, cy, r)} fill={P.glass} opacity={0} />
        {Array.from({ length: TRAIL }, (_, i) => (
          <path key={String(i)} d={wedge(cx, cy, r * 0.97, -SPAN + (i * SPAN) / TRAIL, -SPAN + ((i + 1) * SPAN) / TRAIL + 0.6)} fill={P.radar} opacity={0.04 + (0.36 * (i + 1)) / TRAIL} />
        ))}
        <path d={`M${num(cx)} ${num(cy)}L${num(cx)} ${num(cy - r * 0.97)}`} stroke={P.radarLit} strokeWidth={thin * 1.6} strokeLinecap="round" />
      </g>
      {blips.map(([deg, at]) => {
        const [x, y] = polar(cx, cy, r * at, deg)
        return (
          <g key={`${String(deg)}-${String(at)}`} className="radar-blip">
            <path d={circle(x, y, r * 0.075)} fill={P.radar} opacity={0.35} />
            <path d={circle(x, y, r * 0.04)} fill={P.radarLit} />
          </g>
        )
      })}
      <path d={circle(cx, cy, r * 0.05)} fill={P.radarLit} />
      <path d={arc(cx, cy, r * 0.86, 290, 340)} fill="none" stroke={P.white} strokeWidth={r * 0.06} strokeLinecap="round" opacity={0.12} />
    </g>
  )
}
