import { place } from '../lib/css'
import type { Box } from '../lib/places'
import { Act } from './Act'

interface Props {
  box: Box
  color: string
  ms: number
  delay?: number
  /** How many times it flashes. */
  beats?: number
}

/** A space lit in its owner's colour, breathing `beats` times. */
export function TileFlash({ box, color, ms, delay, beats = 2 }: Props) {
  const kf: Keyframe[] = []
  for (let i = 0; i < beats; i++) {
    const a = i / beats
    const span = 1 / beats
    kf.push({ offset: a, opacity: 0, transform: place(box.x, box.y, 0, 0.92) })
    kf.push({ offset: a + span * 0.3, opacity: 0.85, transform: place(box.x, box.y, 0, 1.1) })
  }
  kf.push({ offset: 1, opacity: 0, transform: place(box.x, box.y, 0, 1.2) })
  return (
    <Act kf={kf} ms={ms} delay={delay} rest={1} className="absolute start-0 top-0">
      <div className="rounded-control" style={{ width: box.w + 8, height: box.h + 8, background: color, boxShadow: `0 0 26px 8px ${color}` }} />
    </Act>
  )
}
