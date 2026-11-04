import { STILL, planGlide, sampleGlide, type Glide, type Keyed } from './glide'
import { overviewPose, poseTransform, viewOf, type Pose, type View } from './pose'

// The camera's one transform, by rAF, never React. Only it and the billboard
// layer's variables are written, only while something moves; nothing runs at rest.

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v))


export class CameraRig {
  view: View = viewOf(390, 844)
  pose: Pose = overviewPose(this.view)
  private vel: Keyed = { ...STILL }
  private plan: Glide | null = null
  private release: (() => void) | null = null
  private raf = 0
  private guard = 0
  private camera: HTMLElement | null = null
  private billboards: HTMLElement | null = null
  private root: HTMLElement | null = null
  private home: () => Pose = () => overviewPose(this.view, this.pose.turn)
  private shakeUntil = 0
  private shakePower = 0
  private nudgeAt = -1e6
  private written = { turn: Number.NaN, tilt: Number.NaN, grow: Number.NaN }
  private reduced = false

  attach(root: HTMLElement, camera: HTMLElement, billboards: HTMLElement): void {
    this.root = root
    this.camera = camera
    this.billboards = billboards
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    this.resize()
  }

  detach(): void {
    cancelAnimationFrame(this.raf)
    this.raf = 0
    this.finish()
    this.root = null
    this.camera = null
    this.billboards = null
  }

  /** The phone turned or the bars moved: the same shot, refitted, at once. */
  resize(): void {
    const root = this.root
    if (!root) return
    this.view = viewOf(root.clientWidth || innerWidth, root.clientHeight || innerHeight)
    root.style.perspective = `${this.view.per.toFixed(0)}px`
    root.style.perspectiveOrigin = `${this.view.ox.toFixed(1)}px ${this.view.oy.toFixed(1)}px`
    this.finish()
    this.pose = this.home()
    this.vel = { ...STILL }
    this.write(performance.now())
  }

  /** A glide is underway (no looking around meanwhile). */
  get moving(): boolean {
    return this.plan !== null
  }

  /** Glides to a shot; `home` is that same shot for any screen size. */
  go(home: () => Pose, ms: number): Promise<void> {
    this.home = home
    return this.moveTo(home(), ms)
  }

  /** Glides to a pose without making it the place to come back to on resize. */
  moveTo(to: Pose, ms: number): Promise<void> {
    this.finish()
    if (ms <= 0 || this.reduced || document.hidden || !this.camera) {
      this.pose = to
      this.vel = { ...STILL }
      this.write(performance.now())
      return Promise.resolve()
    }
    return new Promise((resolve) => {
      this.plan = planGlide(this.pose, to, this.vel, performance.now(), ms)
      this.release = resolve
      // A page hidden mid-glide gets no rAF: the promise still keeps its word.
      this.guard = window.setTimeout(() => {
        if (document.hidden) this.arrive()
      }, ms + 120)
      this.wake()
    })
  }

  /** The camera trembles a moment. */
  shake(hard = false): void {
    if (this.reduced) return
    this.shakePower = hard ? 15 : 7
    this.shakeUntil = performance.now() + (hard ? 620 : 380)
    this.wake()
  }

  /** The little kick of something heavy landing. */
  nudge(): void {
    if (this.reduced) return
    this.nudgeAt = performance.now()
    this.wake()
  }

  /** Looking around: one finger moves the shot by screen pixels. */
  drag(dx: number, dy: number): void {
    const home = this.home()
    const s = Math.exp(this.pose.log)
    const r = (this.pose.turn * Math.PI) / 180
    const ux = dx / s
    const uy = dy / (s * Math.cos((this.pose.tilt * Math.PI) / 180))
    const reach = 150 + 170 * Math.max(0, this.pose.log - home.log)
    const x = this.pose.x - (ux * Math.cos(r) + uy * Math.sin(r))
    const y = this.pose.y - (-ux * Math.sin(r) + uy * Math.cos(r))
    this.pose = { ...this.pose, x: clamp(x, home.x - reach, home.x + reach), y: clamp(y, home.y - reach, home.y + reach) }
    this.vel = { ...STILL }
    this.write(performance.now())
  }

  /** Looking around: two fingers change the zoom by a factor. */
  pinch(factor: number): void {
    const home = this.home()
    this.pose = { ...this.pose, log: clamp(this.pose.log + Math.log(factor), home.log - 0.12, home.log + 1.5) }
    this.vel = { ...STILL }
    this.write(performance.now())
  }

  private wake(): void {
    if (!this.raf && this.camera) this.raf = requestAnimationFrame(this.frame)
  }

  private frame = (now: number): void => {
    this.raf = 0
    const plan = this.plan
    if (plan) {
      const at = sampleGlide(plan, now)
      this.pose = at.pose
      this.vel = at.velocity
      if (at.done) this.arrive()
    }
    this.write(now)
    if (this.plan || now < this.shakeUntil || now - this.nudgeAt < NUDGE_MS) this.wake()
  }

  private arrive(): void {
    const plan = this.plan
    if (!plan) return
    this.pose = plan.to
    this.vel = { ...STILL }
    this.finish()
  }

  /** Whatever was underway stops here; whoever waited on it is released. */
  private finish(): void {
    clearTimeout(this.guard)
    const release = this.release
    this.plan = null
    this.release = null
    release?.()
  }

  private write(now: number): void {
    const camera = this.camera
    if (!camera) return
    let dx = 0
    let dy = 0
    let spin = 0
    if (now < this.shakeUntil) {
      const left = (this.shakeUntil - now) / 620
      const a = this.shakePower * Math.min(1, left * 1.6)
      dx = Math.sin(now * 0.061) * a
      dy = Math.cos(now * 0.047) * a * 0.7
      spin = Math.sin(now * 0.033) * a * 0.04
    }
    const since = now - this.nudgeAt
    if (since < NUDGE_MS) {
      const u = since / NUDGE_MS
      dy += Math.sin(u * Math.PI * 3) * (1 - u) * NUDGE_PX
    }
    camera.style.transform = poseTransform(this.pose, this.view, dx, dy, spin)
    // A tenth of a degree is invisible on a billboard, and a camera only sliding
    // along a side then writes no variable at all.
    const turn = Math.round((this.pose.turn + spin) * 10) / 10
    const tilt = Math.round(this.pose.tilt * 10) / 10
    const grow = Math.round(tokenGrow(this.pose.log) * 100) / 100
    if (turn !== this.written.turn || tilt !== this.written.tilt || grow !== this.written.grow) {
      const layer = this.billboards?.style
      if (turn !== this.written.turn) layer?.setProperty('--bb-turn', `${turn.toFixed(3)}deg`)
      if (tilt !== this.written.tilt) layer?.setProperty('--bb-tilt', `${tilt.toFixed(3)}deg`)
      if (grow !== this.written.grow) layer?.setProperty('--bb-k', String(grow))
      this.written = { turn, tilt, grow }
    }
  }
}

/** How much bigger a token stands the further the camera is. */
const tokenGrow = (log: number): number => 1 + 0.6 * clamp((0.4 - log) / 1.4, 0, 1)

const NUDGE_MS = 320
const NUDGE_PX = 5
