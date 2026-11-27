import { Lamp, Spotlight } from '../../art'
import type { Point } from './Flyer'

/** The lamp swinging over a seat and its light falling on it: the one the table picked. */
export function Spot({ at }: { at: Point }) {
  const h = Math.max(120, at.y + 40)
  return (
    <div className="fixed top-0 animate-rise-in" style={{ left: at.x - 70, width: 140, height: h }}>
      <Spotlight className="absolute inset-x-0 top-10 w-full opacity-80" style={{ height: h - 40 }} />
      <Lamp className="live absolute top-0 left-1/2 w-14 -translate-x-1/2" />
    </div>
  )
}
