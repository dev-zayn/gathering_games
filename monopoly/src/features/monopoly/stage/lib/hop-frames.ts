import type { Point } from './spots'

// A whole walk as one set of keyframes per element, so the compositor plays it
// and a busy main thread cannot trip the token. Offsets are computed in ms.

export interface WalkFrames {
  /** ms */
  total: number
  /** When each hop touches down, ms from the start. */
  lands: number[]
  actor: Keyframe[]
  lift: Keyframe[]
  squash: Keyframe[]
  shadow: Keyframe[]
}

const TAKE_OFF = 0.12
const TOUCH = 0.9
const TAIL = 150
const HIGH = 40

export const atPoint = (p: Point): string => `translate3d(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px,0)`
const up = (z: number): string => `translate3d(0,0,${z.toFixed(2)}px)`
const sq = (x: number, y: number): string => `scale(${String(x)},${String(y)})`
const sh = (k: number, o: number) => ({ transform: `scale(${String(k)})`, opacity: o })

export function walkFrames(from: Point, path: readonly Point[], stepMs: number): WalkFrames {
  const n = path.length
  const total = n * stepMs + TAIL
  const at = (ms: number) => Math.min(1, ms / total)
  const actor: Keyframe[] = [{ offset: 0, transform: atPoint(from) }]
  const lift: Keyframe[] = [{ offset: 0, transform: up(0) }]
  const squash: Keyframe[] = [{ offset: 0, transform: sq(1, 1), easing: 'ease-out' }]
  const shadow: Keyframe[] = [{ offset: 0, ...sh(1, 1) }]
  const lands: number[] = []
  let here = from
  path.forEach((to, k) => {
    const t0 = k * stepMs
    const off = t0 + TAKE_OFF * stepMs
    const down = t0 + TOUCH * stepMs
    const peak = (off + down) / 2
    actor.push({ offset: at(off), transform: atPoint(here), easing: 'linear' }, { offset: at(down), transform: atPoint(to) })
    lift.push(
      { offset: at(off), transform: up(0), easing: 'cubic-bezier(.25,.7,.45,1)' },
      { offset: at(peak), transform: up(HIGH), easing: 'cubic-bezier(.55,0,.75,.3)' },
      { offset: at(down), transform: up(0) },
    )
    squash.push(
      { offset: at(off), transform: sq(1.14, 0.82), easing: 'ease-out' },
      { offset: at(off + (peak - off) * 0.5), transform: sq(0.9, 1.14), easing: 'ease-in-out' },
      { offset: at(down), transform: sq(0.98, 1.04), easing: 'ease-out' },
      { offset: at(down + (1 - TOUCH) * stepMs * 0.6), transform: sq(1.2, 0.76), easing: 'ease-out' },
    )
    shadow.push({ offset: at(off), ...sh(1, 1), easing: 'ease-out' }, { offset: at(peak), ...sh(0.6, 0.45), easing: 'ease-in' }, { offset: at(down), ...sh(1, 1) })
    lands.push(down)
    here = to
  })
  actor.push({ offset: 1, transform: atPoint(here) })
  lift.push({ offset: 1, transform: up(0) })
  squash.push({ offset: at(total - TAIL * 0.45), transform: sq(0.97, 1.05), easing: 'ease-out' }, { offset: 1, transform: sq(1, 1) })
  shadow.push({ offset: 1, ...sh(1, 1) })
  return { total, lands, actor, lift, squash, shadow }
}

export interface FlyFrames {
  actor: Keyframe[]
  lift: Keyframe[]
  squash: Keyframe[]
  shadow: Keyframe[]
}

/** Lifted away high and dropped on the spot with a bounce. */
export function flyFrames(from: Point, to: Point): FlyFrames {
  const HIGHEST = 460
  return {
    actor: [
      { offset: 0, transform: atPoint(from) },
      { offset: 0.14, transform: atPoint(from), easing: 'cubic-bezier(.45,0,.55,1)' },
      { offset: 0.74, transform: atPoint(to) },
      { offset: 1, transform: atPoint(to) },
    ],
    lift: [
      { offset: 0, transform: up(0) },
      { offset: 0.14, transform: up(0), easing: 'cubic-bezier(.2,.7,.35,1)' },
      { offset: 0.46, transform: up(HIGHEST), easing: 'cubic-bezier(.6,0,.85,.4)' },
      { offset: 0.76, transform: up(0), easing: 'cubic-bezier(.2,.7,.4,1)' },
      { offset: 0.86, transform: up(46), easing: 'cubic-bezier(.6,0,.8,.4)' },
      { offset: 0.95, transform: up(0) },
      { offset: 1, transform: up(0) },
    ],
    squash: [
      { offset: 0, transform: sq(1, 1), easing: 'ease-out' },
      { offset: 0.12, transform: sq(1.2, 0.74), easing: 'ease-out' },
      { offset: 0.24, transform: sq(0.86, 1.2), easing: 'ease-in-out' },
      { offset: 0.7, transform: sq(0.92, 1.12) },
      { offset: 0.77, transform: sq(1.28, 0.68), easing: 'ease-out' },
      { offset: 0.86, transform: sq(0.96, 1.06), easing: 'ease-in' },
      { offset: 0.95, transform: sq(1.14, 0.84), easing: 'ease-out' },
      { offset: 1, transform: sq(1, 1) },
    ],
    shadow: [
      { offset: 0, ...sh(1, 1) },
      { offset: 0.14, ...sh(1, 1), easing: 'ease-out' },
      { offset: 0.46, ...sh(0.3, 0.2), easing: 'ease-in' },
      { offset: 0.76, ...sh(1, 1) },
      { offset: 0.86, ...sh(0.7, 0.6) },
      { offset: 0.95, ...sh(1, 1) },
      { offset: 1, ...sh(1, 1) },
    ],
  }
}
