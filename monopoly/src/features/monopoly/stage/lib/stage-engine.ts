import type { Shown } from '@shared/shown'
import { JAIL } from '@shared/data/board'
import type { FocusOpts, HopOpts, StageControls } from '../controls'
import { sideRot, tileCenter, tileRect, walk } from '../geometry'
import { shownStore } from '../shown-store'
import { BoardFx } from './board-fx'
import { CameraRig } from './camera-rig'
import { focusStore } from './focus-store'
import { focusPose, followPose, nearestTurn, overviewPose, project } from './pose'
import { restSpot, standSpot, type Point } from './spots'
import { TokenRig } from './token-rig'

// The board's remote control behind `stage.*`: camera, tokens and effects together.

const OVERVIEW_MS = 900
const FOCUS_MS = 800
const FOLLOW_LEAD = 0.42

export class StageEngine {
  readonly camera = new CameraRig()
  readonly tokens = new TokenRig()
  readonly fx = new BoardFx()
  private walking = 0
  /** Which shot is the latest: a glide cut short must not claim its space. */
  private shot = 0

  /** The table is quiet: fingers may look around. */
  get idle(): boolean {
    return !this.camera.moving && this.walking === 0
  }

  readonly controls: StageControls = {
    overview: (ms = OVERVIEW_MS) => {
      this.shot++
      focusStore.set(null)
      return this.camera.go(() => overviewPose(this.camera.view, this.camera.pose.turn), ms)
    },
    focus: async (tile: number, opts: FocusOpts = {}) => {
      const shot = ++this.shot
      if (focusStore.get() !== tile) focusStore.set(null)
      const { zoom = 1, ms = FOCUS_MS, turn = true } = opts
      await this.camera.go(() => focusPose(tile, this.camera.view, this.camera.pose.turn, zoom, turn), ms)
      if (shot === this.shot) focusStore.set(tile)
    },
    shake: (hard) => {
      this.camera.shake(hard)
    },
    hop: (who, from, steps, opts) => this.hop(who, from, steps, opts),
    flyToken: (who, to, ms) => this.fly(who, to, ms),
    pulse: (tile, color, ms) => {
      this.fx.pulse(tile, color, ms)
    },
    glow: (tiles, color, ms) => {
      this.fx.glow(tiles, color, ms)
    },
    tileBox: (tile) => this.tileBox(tile),
    tokenBox: (who) => this.tokens.box(who),
  }

  private async hop(who: string, from: number, steps: number, opts: HopOpts): Promise<void> {
    const path = walk(from, steps)
    const last = path[path.length - 1]
    if (last === undefined) return
    const shown = shownStore.get()
    const dir = steps < 0 ? -1 : 1
    const shot = ++this.shot
    focusStore.set(null)
    this.walking++
    const start = this.currentSpot(shown, who, from)
    const spots = path.map((tile, i) => (i === path.length - 1 ? restSpot(shown, who, tile, false) : this.passSpot(tile)))
    const aim = (i: number) => this.followAim(path, i, dir)
    // The camera leaves as the token crouches, with a little more time than the hop: it trails.
    void this.camera.moveTo(aim(0), Math.max(620, opts.stepMs * 3.2))
    try {
      await this.tokens.walk(who, start, spots, opts.stepMs, (i) => {
        const tile = path[i]
        if (tile === undefined) return
        const isLast = i === path.length - 1
        this.fx.land(tile, isLast)
        opts.onStep?.(tile, i, isLast)
        if (isLast) return
        void this.camera.moveTo(aim(i + 1), Math.max(460, opts.stepMs * 2.6))
      })
      if (shot === this.shot) {
        void this.camera.go(() => focusPose(last, this.camera.view, this.camera.pose.turn, 0.86), 680)
        focusStore.set(last)
      }
    } finally {
      this.walking--
    }
  }

  private async fly(who: string, to: number, ms: number): Promise<void> {
    const shown = shownStore.get()
    const from = this.currentSpot(shown, who, shown.at[who] ?? 0)
    const end = restSpot(shown, who, to, to === JAIL)
    this.shot++
    focusStore.set(null)
    this.walking++
    void this.camera.go(() => focusPose(to, this.camera.view, this.camera.pose.turn, 0.72), ms * 0.92)
    try {
      await this.tokens.fly(who, from, end, ms, () => {
        this.fx.land(to, true)
        this.camera.shake()
      })
    } finally {
      this.walking--
    }
  }

  private currentSpot(shown: Shown, who: string, tile: number): Point {
    return restSpot(shown, who, tile)
  }

  /** A walker passing a space goes down its middle; past the jail, along the strip. */
  private passSpot(tile: number): Point {
    if (tile === JAIL) return restSpot({ ...shownStore.get(), tokens: {} }, '', JAIL, false)
    return standSpot(tile)
  }

  /** Where the camera looks for the hop to `path[i]`: that space and a bit beyond. */
  private followAim(path: readonly number[], i: number, dir: number) {
    const tile = path[i] ?? 0
    const c = tileCenter(tile)
    const after = path[i + 1]
    const ahead = after === undefined ? c : tileCenter(after)
    const aim = { x: c.x + (ahead.x - c.x) * FOLLOW_LEAD, y: c.y + (ahead.y - c.y) * FOLLOW_LEAD }
    let turn = sideRot(tile)
    // Rounding a corner, the camera goes through the diagonal on its way to the new side.
    if (tile % 10 === 0 && after !== undefined) {
      const a = sideRot((tile - dir + 40) % 40)
      const b = nearestTurn(a, sideRot((tile + dir + 40) % 40))
      turn = (a + b) / 2
    }
    return followPose(aim, nearestTurn(this.camera.pose.turn, turn), this.camera.view)
  }

  private tileBox(tile: number): DOMRect {
    const r = tileRect(tile)
    const cam = this.camera
    const pts = [project(cam.pose, cam.view, r.x, r.y), project(cam.pose, cam.view, r.x + r.w, r.y), project(cam.pose, cam.view, r.x, r.y + r.h), project(cam.pose, cam.view, r.x + r.w, r.y + r.h)]
    const xs = pts.map((p) => p.x)
    const ys = pts.map((p) => p.y)
    const left = Math.min(...xs)
    const top = Math.min(...ys)
    return new DOMRect(left, top, Math.max(...xs) - left, Math.max(...ys) - top)
  }
}
