import { deg, num, px } from './css'
import type { Point } from './places'

// One die's throw: flown in on an arc, two bounces, a little roll to a stop. The
// whole curve is sampled here into keyframes for three boxes: the body's way
// over the table, its tumble, and its shadow on the ground under it.

export interface DiceThrow {
  body: Keyframe[]
  tumble: Keyframe[]
  shadow: Keyframe[]
}

export interface ThrowOpts {
  from: Point
  to: Point
  /** Height of the first arc and the two bounces, px. */
  heights?: readonly [number, number, number]
  /** Whole turns, in degrees, the tumble runs off by the end. */
  spin: readonly [number, number, number]
  /** The pose it stops in. */
  end: readonly [number, number, number]
  size: number
}

/** Where the arcs end, as shares of the throw. */
export const CONTACTS = [0.46, 0.72, 0.87] as const

const easeOut = (u: number, p: number) => 1 - (1 - Math.min(1, u)) ** p

function heightAt(t: number, heights: readonly [number, number, number]): number {
  const [a, b, c] = CONTACTS
  if (t < a) {
    const u = t / a
    return heights[0] * 4 * u * (1 - u)
  }
  if (t < b) {
    const u = (t - a) / (b - a)
    return heights[1] * 4 * u * (1 - u)
  }
  if (t < c) {
    const u = (t - b) / (c - b)
    return heights[2] * 4 * u * (1 - u)
  }
  return 0
}

export function diceThrow({ from, to, heights = [230, 58, 18], spin, end, size }: ThrowOpts): DiceThrow {
  const samples = 34
  const times = new Set<number>()
  for (let i = 0; i <= samples; i++) times.add(i / samples)
  for (const c of CONTACTS) {
    times.add(c)
    times.add(c + 0.018)
  }
  const body: Keyframe[] = []
  const tumble: Keyframe[] = []
  const shadow: Keyframe[] = []
  for (const t of [...times].sort((a, b) => a - b)) {
    const go = easeOut(t / 0.94, 2)
    const gx = from.x + (to.x - from.x) * go
    const gy = from.y + (to.y - from.y) * go
    const h = heightAt(t, heights)
    // Nearer the eye when high; squashed for an instant when it hits.
    const near = 1 + h / 620
    const hit = CONTACTS.some((c) => t >= c && t <= c + 0.018)
    const force = t < 0.5 ? 1 : t < 0.8 ? 0.6 : 0.3
    const sx = near * (hit ? 1 + 0.1 * force : 1)
    const sy = near * (hit ? 1 - 0.14 * force : 1)
    body.push({ offset: t, transform: `translate(${px(gx)}, ${px(gy - h)}) translate(-50%, -50%) scale(${num(sx)}, ${num(sy)})`, opacity: t < 0.03 ? t / 0.03 : 1 })
    const roll = 1 - easeOut(t / 0.93, 2.4)
    tumble.push({
      offset: t,
      transform: `rotateX(${deg(end[0] + spin[0] * roll)}) rotateY(${deg(end[1] + spin[1] * roll)}) rotateZ(${deg(end[2] + spin[2] * roll)})`,
    })
    const far = Math.min(1, h / 200)
    shadow.push({
      offset: t,
      transform: `translate(${px(gx)}, ${px(gy + size * 0.6)}) translate(-50%, -50%) scale(${num(1 + far * 0.9)})`,
      opacity: num(0.7 - far * 0.5),
    })
  }
  return { body, tumble, shadow }
}

/** The face turned to the eye for each value (the cube's own frame). */
export const FACE_TURN: Readonly<Record<number, string>> = {
  1: 'rotateY(0deg)',
  6: 'rotateY(180deg)',
  2: 'rotateY(-90deg)',
  5: 'rotateY(90deg)',
  3: 'rotateX(-90deg)',
  4: 'rotateX(90deg)',
}

export const FACE_PLACE: readonly (readonly [number, string])[] = [
  [1, ''],
  [6, 'rotateY(180deg) '],
  [2, 'rotateY(90deg) '],
  [5, 'rotateY(-90deg) '],
  [3, 'rotateX(90deg) '],
  [4, 'rotateX(-90deg) '],
]
