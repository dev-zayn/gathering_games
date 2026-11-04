import { POSE_KEYS, type Pose } from './pose'

// A minimum-jerk curve per number: leaves at a given speed, arrives on time, at
// rest, with no acceleration left over. Replanning from wherever the camera is
// keeps its speed, so a glide that replaces another never kicks.

export type Keyed = Record<(typeof POSE_KEYS)[number], number>

export const STILL: Keyed = { x: 0, y: 0, turn: 0, tilt: 0, log: 0, sy: 0 }

export interface Glide {
  from: Pose
  to: Pose
  /** The starting velocity × duration, per key. */
  push: Keyed
  start: number
  ms: number
}

export function planGlide(from: Pose, to: Pose, velocity: Keyed, start: number, ms: number): Glide {
  const push = { ...STILL }
  for (const k of POSE_KEYS) push[k] = velocity[k] * ms
  return { from: { ...from }, to, push, start, ms }
}

/** Where a glide is at `now`, how fast it is going, and whether it has arrived. */
export function sampleGlide(g: Glide, now: number): { pose: Pose; velocity: Keyed; done: boolean } {
  const u = Math.min(1, Math.max(0, (now - g.start) / g.ms))
  const u2 = u * u
  const u3 = u2 * u
  const pose = { ...g.to }
  const velocity = { ...STILL }
  for (const k of POSE_KEYS) {
    const h = g.to[k] - g.from[k]
    const V = g.push[k]
    const c3 = 10 * h - 6 * V
    const c4 = -15 * h + 8 * V
    const c5 = 6 * h - 3 * V
    pose[k] = g.from[k] + V * u + c3 * u3 + c4 * u3 * u + c5 * u3 * u2
    velocity[k] = (V + 3 * c3 * u2 + 4 * c4 * u3 + 5 * c5 * u3 * u) / g.ms
  }
  return { pose, velocity, done: u >= 1 }
}
