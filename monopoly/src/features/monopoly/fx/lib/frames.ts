import { place } from './css'
import type { Point } from './places'

// Keyframes used by more than one moment. All transform and opacity, all made
// to run on the compositor with a `linear` easing (the curve is in the samples).

export interface ArcOpts {
  from: Point
  to: Point
  /** How far above the straight line the middle of the flight is. */
  lift: number
  spin?: number
  turn0?: number
  s0?: number
  s1?: number
  /** Fades in at the start and out on arrival. */
  fade?: boolean
  /** A curve through this point instead of a parabola (a jet that turns). */
  via?: Point
}

/** A thrown thing: straight in x, a parabola in y. */
export function arc({ from, to, lift, spin = 0, turn0 = 0, s0 = 1, s1 = 1, fade = true, via }: ArcOpts): Keyframe[] {
  const n = 14
  const frames: Keyframe[] = []
  // A throw along the rail at the top of the screen dips under it, or it would leave the screen.
  const bow = Math.min(from.y, to.y) - lift < 24 ? -lift : lift
  for (let i = 0; i <= n; i++) {
    const u = i / n
    const v = 1 - u
    const x = via ? v * v * from.x + 2 * v * u * via.x + u * u * to.x : from.x + (to.x - from.x) * u
    const y = via ? v * v * from.y + 2 * v * u * via.y + u * u * to.y : from.y + (to.y - from.y) * u - 4 * bow * u * (1 - u)
    const s = s0 + (s1 - s0) * u + 0.22 * Math.sin(Math.PI * u)
    frames.push({
      offset: u,
      transform: place(x, y, turn0 + spin * u, s),
      opacity: !fade ? 1 : u < 0.1 ? u / 0.1 : u > 0.94 ? (1 - u) / 0.06 : 1,
    })
  }
  return frames
}

/** Springs in with an overshoot, holds, leaves up: the life of a word. */
export function lifeOfWord(x: number, y: number, rise: number, rotate = 0, inShare = 0.22, outShare = 0.3): Keyframe[] {
  return [
    { offset: 0, opacity: 0, transform: place(x, y + 10, rotate, 0.5) },
    { offset: inShare * 0.65, opacity: 1, transform: place(x, y - rise * 0.2, rotate, 1.18) },
    { offset: inShare, opacity: 1, transform: place(x, y - rise * 0.25, rotate, 1) },
    { offset: 1 - outShare, opacity: 1, transform: place(x, y - rise * 0.7, rotate, 1) },
    { offset: 1, opacity: 0, transform: place(x, y - rise, rotate, 0.96) },
  ]
}

/** Falls from above the screen to below it, swaying (a banknote, a coin). */
export function fall(x: number, sway: number, spin: number, top: number, bottom: number): Keyframe[] {
  const n = 8
  const frames: Keyframe[] = []
  for (let i = 0; i <= n; i++) {
    const u = i / n
    frames.push({
      offset: u,
      transform: place(x + Math.sin(u * Math.PI * 2.4) * sway, top + (bottom - top) * u * u * 0.55 + (bottom - top) * u * 0.45, spin * u, 1),
      opacity: u < 0.08 ? u / 0.08 : u > 0.88 ? (1 - u) / 0.12 : 1,
    })
  }
  return frames
}

/** Screen-wide veil: in, hold, out. */
export const veil = (peak: number, inShare = 0.12, outShare = 0.18): Keyframe[] => [
  { offset: 0, opacity: 0 },
  { offset: inShare, opacity: peak },
  { offset: 1 - outShare, opacity: peak },
  { offset: 1, opacity: 0 },
]
