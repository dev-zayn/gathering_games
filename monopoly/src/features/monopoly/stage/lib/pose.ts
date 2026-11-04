import { CORNER, TILE_W, WORLD, sideRot, tileCenter } from '../geometry'

// The camera as numbers. One pose is one CSS transform:
//   translate(sx, sy) rotateX(tilt) rotateZ(turn) scale3d(s) translate(-x, -y)
// so the world point (x, y) always lands on the screen point (w / 2, sy) before
// perspective. `log` is the scale's natural log: a zoom eased in log space feels
// even all the way down.

export interface Pose {
  x: number
  y: number
  turn: number
  tilt: number
  log: number
  sy: number
}

export interface View {
  w: number
  h: number
  /** The CSS perspective, px. */
  per: number
  /** The perspective origin, px. */
  ox: number
  oy: number
  /** What the HUD leaves of the screen. */
  top: number
  bottom: number
}

export const POSE_KEYS = ['x', 'y', 'turn', 'tilt', 'log', 'sy'] as const

const RAIL = 76
const DOCK = 200
/** The frame round the board and how far under it the slab goes, in world px. */
export const RIM = 26
export const SLAB = 34
const OVERVIEW_TILT = 38
const FOCUS_TILT = 56
const FOLLOW_TILT = 50
const OVERVIEW_MARGIN = 6

export function viewOf(w: number, h: number): View {
  const top = RAIL
  const bottom = Math.max(top + 200, h - DOCK)
  return { w, h, per: Math.max(900, h * 1.35), ox: w / 2, oy: (top + bottom) / 2, top, bottom }
}

export function poseTransform(p: Pose, v: View, dx = 0, dy = 0, spin = 0): string {
  const s = Math.exp(p.log)
  return `translate3d(${(v.w / 2 + dx).toFixed(2)}px,${(p.sy + dy).toFixed(2)}px,0) rotateX(${p.tilt.toFixed(3)}deg) rotateZ(${(p.turn + spin).toFixed(3)}deg) scale3d(${s.toFixed(4)},${s.toFixed(4)},${s.toFixed(4)}) translate3d(${(-p.x).toFixed(2)}px,${(-p.y).toFixed(2)}px,0)`
}

const RAD = Math.PI / 180

/** A world point on the screen under a pose. */
export function project(p: Pose, v: View, wx: number, wy: number, wz = 0): { x: number; y: number } {
  const s = Math.exp(p.log)
  const r = p.turn * RAD
  const t = p.tilt * RAD
  const lx = (wx - p.x) * s
  const ly = (wy - p.y) * s
  const lz = wz * s
  const x1 = lx * Math.cos(r) - ly * Math.sin(r)
  const y1 = lx * Math.sin(r) + ly * Math.cos(r)
  const y2 = y1 * Math.cos(t) - lz * Math.sin(t)
  const z2 = y1 * Math.sin(t) + lz * Math.cos(t)
  const k = v.per / Math.max(1, v.per - z2)
  return { x: v.ox + (x1 + v.w / 2 - v.ox) * k, y: v.oy + (y2 + p.sy - v.oy) * k }
}

/** The world point of the board's plane under a screen point. */
export function unproject(p: Pose, v: View, px: number, py: number): { x: number; y: number } {
  const s = Math.exp(p.log)
  const r = p.turn * RAD
  const t = p.tilt * RAD
  const y1 = (v.per * (py - p.sy)) / (v.per * Math.cos(t) + (py - v.oy) * Math.sin(t))
  const x1 = ((px - v.ox) * (v.per - y1 * Math.sin(t))) / v.per + v.ox - v.w / 2
  const lx = x1 * Math.cos(r) + y1 * Math.sin(r)
  const ly = -x1 * Math.sin(r) + y1 * Math.cos(r)
  return { x: lx / s + p.x, y: ly / s + p.y }
}

/** The same angle as `target`, the fewest degrees from `from`. */
export function nearestTurn(from: number, target: number): number {
  return target + Math.round((from - target) / 360) * 360
}

/** The whole board, tilted, between the rail and the dock, as wide as the phone allows. */
export function overviewPose(v: View, turnFrom = 0): Pose {
  const pose: Pose = { x: WORLD / 2, y: WORLD / 2, turn: 0, tilt: OVERVIEW_TILT, log: 0, sy: (v.top + v.bottom) / 2 }
  const e = RIM + 2
  const corners: readonly (readonly [number, number, number])[] = [
    [-e, -e, 0],
    [WORLD + e, -e, 0],
    [-e, WORLD + e, 0],
    [WORLD + e, WORLD + e, 0],
    [-e, WORLD + e, -SLAB],
    [WORLD + e, WORLD + e, -SLAB],
  ]
  const measure = () => {
    const pts = corners.map(([x, y, z]) => project(pose, v, x, y, z))
    const xs = pts.map((q) => q.x)
    const ys = pts.map((q) => q.y)
    return { w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), mid: (Math.max(...ys) + Math.min(...ys)) / 2 }
  }
  let lo = -3
  let hi = 1
  for (let n = 0; n < 24; n++) {
    const mid = (lo + hi) / 2
    pose.log = mid
    const m = measure()
    pose.sy += (v.top + v.bottom) / 2 - m.mid
    const fits = m.w <= v.w - OVERVIEW_MARGIN * 2 && m.h <= v.bottom - v.top - OVERVIEW_MARGIN * 2
    if (fits) lo = mid
    else hi = mid
  }
  pose.log = lo
  for (let n = 0; n < 3; n++) pose.sy += (v.top + v.bottom) / 2 - measure().mid
  pose.turn = nearestTurn(turnFrom, 0)
  return pose
}

/** How much of the phone's width one ordinary space takes in a close-up. */
const CLOSE_SHARE = 0.36

const closeLog = (tile: number, v: View, zoom: number): number => {
  const wide = tile % 10 === 0 ? CORNER : TILE_W
  return Math.log(((CLOSE_SHARE * v.w) / wide) * zoom)
}

export function focusPose(tile: number, v: View, turnFrom: number, zoom = 1, turn = true): Pose {
  const c = tileCenter(tile)
  const screen = v.top + (v.bottom - v.top) * 0.6
  return { x: c.x, y: c.y, turn: turn ? nearestTurn(turnFrom, sideRot(tile)) : turnFrom, tilt: FOCUS_TILT, log: closeLog(tile, v, zoom), sy: screen }
}

/** The camera while a token walks: wider than a close-up, aimed a little ahead of it. */
export function followPose(aim: { x: number; y: number }, turn: number, v: View): Pose {
  return { x: aim.x, y: aim.y, turn, tilt: FOLLOW_TILT, log: Math.log(((CLOSE_SHARE * v.w) / TILE_W) * 0.66), sy: v.top + (v.bottom - v.top) * 0.58 }
}
