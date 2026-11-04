import { Gavel } from '@/features/monopoly/art/props'
import { deg, px } from '../lib/css'
import { Act } from './Act'

interface Props {
  /** The brass pin, on the screen: the gavel turns round it. */
  pin: { x: number; y: number }
  /** The art's square, px. */
  size: number
  /** When each blow lands, ms. */
  blows: readonly number[]
  ms: number
}

// The art is drawn raised; at −45° its handle lies flat and the head's face is down.
const RAISED = 6
const WOUND = 24
const HIT = -45

/** A wrist's swing: hangs raised, winds back, comes down flat on the block, recoils. */
export function GavelSwing({ pin, size, blows, ms }: Props) {
  const pose = (r: number) => `translate(${px(pin.x - size * 0.75)}, ${px(pin.y - size * 0.8)}) rotate(${deg(r)})`
  const at = (t: number) => Math.max(0, Math.min(1, t / ms))
  const kf: Keyframe[] = [
    { offset: 0, opacity: 0, transform: pose(RAISED + 30) },
    { offset: at(Math.min(90, (blows[0] ?? 200) * 0.4)), opacity: 1, transform: pose(RAISED) },
  ]
  blows.forEach((b) => {
    kf.push({ offset: at(b - 90), opacity: 1, transform: pose(WOUND) })
    kf.push({ offset: at(b), opacity: 1, transform: pose(HIT) })
    kf.push({ offset: at(b + 50), opacity: 1, transform: pose(HIT + 13) })
    kf.push({ offset: at(b + 110), opacity: 1, transform: pose(HIT + 5) })
    kf.push({ offset: at(b + 170), opacity: 1, transform: pose(RAISED - 8) })
  })
  kf.push({ offset: 1, opacity: 0, transform: pose(RAISED) })
  return (
    <Act kf={kf} ms={ms} rest={3} className="absolute start-0 top-0" style={{ width: size, height: size, transformOrigin: '75% 80%' }}>
      <Gavel className="size-full" />
    </Act>
  )
}
