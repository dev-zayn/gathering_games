import { Bars } from '@/features/monopoly/art/props'
import { px } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'

interface Props {
  /** When the bars hit the ground, ms. */
  slam: number
  /** When they start up again, ms. */
  rise: number
  ms: number
  /** Start already down (let out of jail). */
  startDown?: boolean
}

/** A full-screen cell door, its bars the art tiled up the screen: drops with a bounce, holds, lifts. */
export function BarsDrop({ slam, rise, ms, startDown = false }: Props) {
  const { w, h } = screenSize()
  const side = Math.max(w, 360)
  // The art's bands sit a tenth in from each edge: tiles overlap so one band serves both.
  const pitch = side * 0.8
  const rows = Math.ceil(h / pitch) + 1
  const tall = rows * pitch + side * 0.2
  const down = h - tall + side * 0.06
  const up = -tall - 20
  const y = (n: number) => `translateY(${px(n)})`
  const kf: Keyframe[] = startDown
    ? [
        { offset: 0, transform: y(down), opacity: 0 },
        { offset: 0.05, transform: y(down), opacity: 1 },
        { offset: Math.max(0.06, rise / ms), transform: y(down + 12), opacity: 1 },
        { offset: 1, transform: y(up), opacity: 1 },
      ]
    : [
        { offset: 0, transform: y(up), opacity: 1 },
        { offset: Math.max(0, slam - 170) / ms, transform: y(up), opacity: 1 },
        { offset: slam / ms, transform: y(down), opacity: 1 },
        { offset: (slam + 80) / ms, transform: y(down - 46), opacity: 1 },
        { offset: (slam + 160) / ms, transform: y(down), opacity: 1 },
        { offset: (slam + 200) / ms, transform: y(down - 10), opacity: 1 },
        { offset: (slam + 240) / ms, transform: y(down), opacity: 1 },
        { offset: rise / ms, transform: y(down), opacity: 1 },
        { offset: 1, transform: y(up), opacity: 1 },
      ]
  return (
    <Act kf={kf} ms={ms} rest={startDown ? 1 : 2} className="absolute start-0 top-0" style={{ width: w, height: tall }}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="absolute start-0 flex justify-center" style={{ top: i * pitch, width: w, height: side }}>
          <Bars className="block shrink-0" style={{ width: side, height: side }} />
        </div>
      ))}
    </Act>
  )
}
