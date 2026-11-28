import { describe, expect, test } from 'bun:test'
import { planGlide, sampleGlide, STILL } from '../src/features/monopoly/stage/lib/glide'
import { POSE_KEYS, type Pose } from '../src/features/monopoly/stage/lib/pose'

// The camera's curves: a glide cut short and replanned keeps its speed, but never
// flies past where it is going (it once zoomed to four times its mark as a walk began).

const overview: Pose = { x: 500, y: 500, turn: 0, tilt: 38, log: -0.34, sy: 321 }
const closeUp: Pose = { x: 470, y: 930, turn: 0, tilt: 56, log: 1.89, sy: 430 }
const follow: Pose = { x: 440, y: 930, turn: 0, tilt: 50, log: 1.47, sy: 420 }

const expectAt = (p: Pose | undefined, q: Pose) => {
  for (const k of POSE_KEYS) expect(p?.[k]).toBeCloseTo(q[k], 9)
}

/** Every sample of a glide, every few ms. */
function samples(from: Pose, to: Pose, velocity: typeof STILL, ms: number): Pose[] {
  const g = planGlide(from, to, velocity, 0, ms)
  return Array.from({ length: 101 }, (_, i) => sampleGlide(g, (i * ms) / 100).pose)
}

describe('the camera glide', () => {
  test('from rest it arrives on time, between its ends', () => {
    const path = samples(overview, closeUp, STILL, 800)
    expectAt(path.at(-1), closeUp)
    for (const p of path) expect(p.log).toBeLessThanOrEqual(closeUp.log + 1e-9)
  })

  test('cut off at full speed and sent a little further, it does not overshoot', () => {
    // The walk's script: a 240 ms dive onto the first space, replaced 90 ms in by the walk's follow shot.
    const dive = planGlide(overview, closeUp, STILL, 0, 240)
    const mid = sampleGlide(dive, 90)
    const path = samples(mid.pose, follow, mid.velocity, 620)
    for (const k of POSE_KEYS) {
      const lo = Math.min(mid.pose[k], follow[k])
      const hi = Math.max(mid.pose[k], follow[k])
      const slack = k === 'log' ? 0.03 : k === 'turn' || k === 'tilt' ? 1.5 : 6
      for (const p of path) {
        expect(p[k]).toBeGreaterThanOrEqual(lo - slack)
        expect(p[k]).toBeLessThanOrEqual(hi + slack)
      }
    }
    expectAt(path.at(-1), follow)
  })

  test('a speed it can carry without passing the mark is kept: no kick', () => {
    const v = { ...STILL, x: 0.05 }
    const g = planGlide(overview, { ...overview, x: 600 }, v, 0, 1000)
    const at = sampleGlide(g, 0)
    expect(at.velocity.x).toBeCloseTo(0.05, 6)
  })
})
