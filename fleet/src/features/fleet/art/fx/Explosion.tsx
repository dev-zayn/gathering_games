import { cn } from '@/lib/utils'
import { circle, INK, polar, poly, star } from '../kit'
import { P } from '../palette'

const SPIKES = [47, 38, 45, 34, 48, 37, 43, 40, 47, 35, 44, 39, 46, 36]
const DIPS = [30, 27, 31, 26, 29, 28, 30, 25, 31, 27, 28, 29, 26, 30]
const fire = (k: number, dy = 0) => star(50, 52 + dy, 14, SPIKES.map((r) => r * k), DIPS.map((r) => r * k), 6)

/** The smoke rolling off behind the fire: puffs around its rim. */
const PUFFS: readonly (readonly [number, number])[] = [[-50, 15], [-10, 13], [40, 16], [100, 14], [150, 17], [210, 15], [262, 13], [312, 16]]

/** A chunk of debris flung out at angle deg. */
function chunk(deg: number, r: number, s: number): string {
  const [x, y] = polar(50, 52, r, deg)
  return poly([polar(x, y, s, deg + 20), polar(x, y, s * 0.7, deg + 120), polar(x, y, s * 0.9, deg + 200), polar(x, y, s * 0.6, deg + 290)])
}
const DEBRIS = [chunk(28, 47, 4.2), chunk(118, 46, 3.4), chunk(206, 47, 4), chunk(296, 45, 3.6)].join('')
const SPARKS = [polar(50, 52, 44, 70), polar(50, 52, 42, 160), polar(50, 52, 45, 250), polar(50, 52, 41, 340)]

/** A big fire burst for the theatre: smoke puffs behind, rings of red, orange and
 *  yellow fire, a white-hot heart, debris and sparks flung out. */
export function Explosion({ className }: { className?: string }) {
  const puffs = PUFFS.map(([deg, r]) => {
    const [x, y] = polar(50, 52, 34, deg)
    return circle(x, y, r)
  }).join('')
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={puffs} fill={P.steel} strokeWidth={4} />
        <path d={puffs} fill={P.steel} stroke="none" />
        <path d={fire(1)} fill={P.red} strokeWidth={5} />
        <path d={fire(0.74, 2)} fill={P.orange} stroke="none" />
        <path d={fire(0.5, 3)} fill={P.yellow} stroke="none" />
        <path d={fire(0.28, 3.5)} fill={P.yellowLit} stroke="none" />
        <path d={circle(50, 55, 6.5)} fill={P.white} stroke="none" />
        <path d={DEBRIS} fill={P.ink} strokeWidth={1.5} />
        {SPARKS.map(([x, y]) => (
          <path key={`${String(x)},${String(y)}`} d={circle(x, y, 2.4)} fill={P.yellowLit} stroke="none" />
        ))}
      </g>
    </svg>
  )
}
