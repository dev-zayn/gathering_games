import { cn } from '@/lib/utils'
import { circle, INK, rivet, star } from '../kit'
import { P } from '../palette'

const SHIELD = 'M20 5H80V46C80 70 65 85 50 96C35 85 20 70 20 46Z'
const SHIELD_SHADE = 'M50 5H80V46C80 70 65 85 50 96Z'
const SHIELD_RIM = 'M25.5 10.5H74.5V46C74.5 66.5 62 79.5 50 89C38 79.5 25.5 66.5 25.5 46Z'
/** The left wing, three tiers of feathers swept out and up; the right is its mirror. */
const WING =
  'M44 48C34 41 17 37 2 40C9 44.5 15 46.5 20 48C13 49 8 51.5 4 55.5C12 56 19 55.8 25 55C20 57 16 60 13.5 64C24 64.5 35 61 44 57Z'
const FEATHERS = 'M20 48C28 48.6 36 49.6 44 51M25 55C32 55 38 54.6 44 54.2'
const ANCHOR =
  'M46 38H54V79C59.5 78 63.5 75 65.5 70.5L60.5 70.5L71 59.5L75.5 74L71.5 72.5C68 82.5 60 89 50 89C40 89 32 82.5 28.5 72.5L24.5 74L29 59.5L39.5 70.5L34.5 70.5C36.5 75 40.5 78 46 79Z'
const ANCHOR_SHADE = 'M50 38H54V79C59.5 78 63.5 75 65.5 70.5L60.5 70.5L71 59.5L75.5 74L71.5 72.5C68 82.5 60 89 50 89Z'
const STOCK = 'M37 40H63V45.5H37Z'
const RIVETS = [rivet(31, 16, 2), rivet(69, 16, 2)]

/** The game's insignia: a riveted shield with a gold rim, an anchor crossed with
 *  silver wings, a star above it. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={SHIELD} fill={P.steel} strokeWidth={4} />
        <path d={SHIELD_SHADE} fill={P.panelLit} stroke="none" />
        <path d={SHIELD_RIM} fill="none" stroke={P.yellow} strokeWidth={2.6} />
        <path d={star(50, 20, 5, 7.4, 3.1, 0)} fill={P.yellow} strokeWidth={2.4} />
        {RIVETS.map((r) => (
          <g key={r.d} stroke="none">
            <path d={r.d} fill={P.ink} />
            <path d={r.lit} fill={P.steelLit} />
          </g>
        ))}
        {[1, -1].map((s) => (
          <g key={String(s)} transform={s === 1 ? undefined : 'matrix(-1 0 0 1 100 0)'}>
            <path d={WING} fill={s === 1 ? P.white : P.whiteDeep} strokeWidth={3} />
            <path d={FEATHERS} fill="none" stroke={s === 1 ? P.whiteDeep : P.steelLit} strokeWidth={1.8} />
          </g>
        ))}
        <path d={circle(50, 35.5, 4.2)} fill="none" strokeWidth={7} />
        <path d={circle(50, 35.5, 4.2)} fill="none" stroke={P.yellow} strokeWidth={3} />
        <path d={ANCHOR} fill={P.yellow} strokeWidth={3} />
        <path d={ANCHOR_SHADE} fill={P.yellowDeep} stroke="none" opacity={0.7} />
        <path d={ANCHOR} fill="none" strokeWidth={3} />
        <path d={STOCK} fill={P.yellowLit} strokeWidth={3} />
      </g>
    </svg>
  )
}
