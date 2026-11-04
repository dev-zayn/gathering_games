import { useState } from 'react'
import type { Dice } from '@shared/protocol'
import { diceThrow, type ThrowOpts } from '../lib/dice-path'
import { randomBetween, randomSign } from '../lib/chance'
import { px } from '../lib/css'
import type { Point } from '../lib/places'
import { Act } from './Act'
import { DiceCrack } from './DiceCrack'
import { DieCube } from './DieCube'

interface Props {
  dice: Dice
  /** Where each die starts (the fist above the roll key, or under the screen's edge). */
  from: readonly [Point, Point]
  to: readonly [Point, Point]
  /** The throw, landing to a stop. */
  ms: number
  /** How long they lie on the table after, then fade. */
  lingerMs: number
  size?: number
  heights?: ThrowOpts['heights']
  cracked?: boolean
}

interface Thrown {
  yaw: number
  frames: ReturnType<typeof diceThrow>
}

function thrown(from: Point, to: Point, size: number, heights: ThrowOpts['heights']): Thrown {
  return {
    yaw: Math.round(randomBetween(-16, 16)),
    frames: diceThrow({
      from,
      to,
      size,
      heights,
      end: [-24, randomBetween(14, 24) * randomSign(), 0],
      spin: [randomBetween(3, 4) * 360 * randomSign(), randomBetween(2, 3) * 360 * randomSign(), randomBetween(0.5, 1.5) * 360],
    }),
  }
}

/**
 * Two ivory dice flung up from the bottom of the screen, tumbling on an arc and
 * bouncing twice, each with its shadow on the table, stopping dead on the
 * event's numbers. Real cubes, in CSS 3D.
 */
export function Dice3D({ dice, from, to, ms, lingerMs, size = 54, heights, cracked = false }: Props) {
  const [pair] = useState(() => [thrown(from[0], to[0], size, heights), thrown(from[1], to[1], size, heights)] as const)
  const total = ms + lingerMs
  const fadeAt = ms / total
  const outro: Keyframe[] = [
    { offset: 0, opacity: 1, transform: 'scale(1)' },
    { offset: Math.min(0.99, fadeAt + (1 - fadeAt) * 0.7), opacity: 1, transform: 'scale(1)' },
    { offset: 1, opacity: 0, transform: 'scale(0.82)' },
  ]
  return (
    <Act kf={outro} ms={total} rest={0} className="absolute inset-0 origin-center">
      {pair.map(({ frames }, i) => (
        <Act key={`s${String(i)}`} kf={frames.shadow} ms={ms} className="absolute start-0 top-0">
          <div className="rounded-full bg-radial from-gold-ink from-30% to-transparent to-70%" style={{ width: px(size * 1.9), height: px(size * 0.8) }} />
        </Act>
      ))}
      {pair.map(({ yaw, frames }, i) => (
        <Act key={`b${String(i)}`} kf={frames.body} ms={ms} rest={frames.body.length - 1} className="preserve-3d absolute start-0 top-0" style={{ width: px(size), height: px(size), perspective: '640px' }}>
          <Act kf={frames.tumble} ms={ms} rest={frames.tumble.length - 1} className="preserve-3d size-full">
            <DieCube value={dice[i] ?? 1} size={size} yaw={yaw} />
          </Act>
          {cracked && <DiceCrack delayMs={ms * 0.9} seed={i} />}
        </Act>
      ))}
    </Act>
  )
}
