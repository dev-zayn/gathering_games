import { cn } from '@/lib/utils'
import { WORLD } from './geometry'
import { StreetLamp } from './art/StreetLamp'
import { bbAt } from './lib/css'
import { RIM } from './lib/pose'
import { lampsOn, phaseOf } from './lib/daylight'
import { useShown } from './shown-store'

const E = -RIM / 2
const F = WORLD + RIM / 2
const SPOTS: readonly (readonly [number, number])[] = [
  [E, E],
  [F, E],
  [E, F],
  [F, F],
  [WORLD / 2, E],
  [WORLD / 2, F],
  [E, WORLD / 2],
  [F, WORLD / 2],
]

/** Lamps on the board's rim. Their glows lie on the frame; dusk and night turn them on. */
export function StreetLamps() {
  const on = lampsOn(phaseOf(useShown().round))
  return (
    <>
      {SPOTS.map(([x, y]) => (
        <div key={String(x * 5000 + y)} className={cn('st-lamp-glow', on && 'st-lamp-glow-on')} style={{ left: x, top: y }} />
      ))}
      {SPOTS.map(([x, y]) => (
        <div key={String(x * 5000 + y)} className="st-bb st-bb-at" style={bbAt(x, y)}>
          <StreetLamp lit={on} className="st-lamp" />
        </div>
      ))}
    </>
  )
}
