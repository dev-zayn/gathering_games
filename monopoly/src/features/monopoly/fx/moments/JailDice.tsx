import type { Dice } from '@shared/protocol'
import { place } from '../lib/css'
import { landing } from '../lib/dice-landing'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { Dice3D } from './Dice3D'

interface Props {
  dice: Dice
  ms: number
  lingerMs: number
}

const RODS = [0, 1, 2, 3, 4]

/** A try for doubles from inside: the dice come down in a small frame, behind thin rods. */
export function JailDice({ dice, ms, lingerMs }: Props) {
  const { w, h } = screenSize()
  const frame = { x: w / 2, y: h * 0.5 }
  const total = ms + lingerMs
  const stay: Keyframe[] = [
    { offset: 0, opacity: 0, transform: place(frame.x, frame.y, 0, 0.82) },
    { offset: 0.08, opacity: 1, transform: place(frame.x, frame.y, 0, 1.03) },
    { offset: 0.14, opacity: 1, transform: place(frame.x, frame.y, 0, 1) },
    { offset: 0.92, opacity: 1, transform: place(frame.x, frame.y, 0, 1) },
    { offset: 1, opacity: 0, transform: place(frame.x, frame.y, 0, 0.96) },
  ]
  return (
    <>
      <Act kf={stay} ms={total} className="absolute start-0 top-0 h-40 w-64 rounded-card border-4 border-paper-ink bg-velvet-deep shadow-court" />
      <Dice3D
        dice={dice}
        from={landing({ x: frame.x, y: frame.y - 56 }, 26)}
        to={landing({ x: frame.x, y: frame.y + 8 }, 44)}
        ms={ms}
        lingerMs={lingerMs}
        size={50}
        heights={[20, 26, 10]}
      />
      <Act kf={stay} ms={total} className="absolute start-0 top-0 flex h-40 w-64 justify-around overflow-hidden rounded-card border-4 border-paper-ink px-4">
        {RODS.map((r) => (
          <span key={r} className="h-full w-1.5 border-x border-paper-ink bg-ink-soft" />
        ))}
      </Act>
    </>
  )
}
