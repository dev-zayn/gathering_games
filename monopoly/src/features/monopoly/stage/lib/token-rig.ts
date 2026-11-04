import { atPoint, flyFrames, walkFrames } from './hop-frames'
import type { Point } from './spots'

// Moves tokens imperatively. While a walk or a flight plays, the animations own
// the elements and hold their last frame; React's position takes over when it has
// caught up (`rest`), with nothing to see. A token shuffled aside by a neighbour
// slides there on its own short animation.

export interface TokenParts {
  actor: HTMLElement
  lift: HTMLElement
  squash: HTMLElement
  shadow: HTMLElement
  /** A plain element whose box is the token's. */
  probe: HTMLElement
}

interface Held {
  parts: TokenParts
  /** What the DOM's inline style says. */
  rest: Point | null
  /** Where an animation is holding it, or null. */
  landed: Point | null
  anims: Animation[]
  busy: boolean
}

const near = (a: Point, b: Point) => Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) < 0.5

export class TokenRig {
  private tokens = new Map<string, Held>()
  private timers = new Set<number>()
  private reduced = false

  constructor() {
    this.reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  attach(who: string, parts: TokenParts): void {
    this.tokens.set(who, { parts, rest: null, landed: null, anims: [], busy: false })
  }

  detach(who: string): void {
    const t = this.tokens.get(who)
    t?.anims.forEach((a) => {
      a.cancel()
    })
    this.tokens.delete(who)
  }

  clear(): void {
    this.timers.forEach((id) => {
      clearTimeout(id)
    })
    this.timers.clear()
  }

  box(who: string): DOMRect | null {
    return this.tokens.get(who)?.parts.probe.getBoundingClientRect() ?? null
  }

  /** React has drawn this token at `to`. */
  rest(who: string, to: Point): void {
    const t = this.tokens.get(who)
    if (!t) return
    const was = t.rest
    t.rest = to
    if (t.busy) return
    const landed = t.landed
    if (landed) {
      this.release(t)
      if (near(landed, to)) return
      this.slide(t, landed, to)
      return
    }
    if (was && !near(was, to)) this.slide(t, was, to)
  }

  /** A walk. `path` ends on the landing spot. Touch-downs call `onTouch`. */
  walk(who: string, from: Point, path: readonly Point[], stepMs: number, onTouch: (index: number) => void): Promise<void> {
    const t = this.tokens.get(who)
    const skip = document.hidden || this.reduced || !t
    const f = walkFrames(from, path, stepMs)
    if (document.hidden) {
      path.forEach((_, i) => {
        onTouch(i)
      })
      if (t) this.hold(t, path[path.length - 1] ?? from)
      return Promise.resolve()
    }
    if (skip) return this.plainWalk(t, path, stepMs, onTouch)
    this.release(t)
    t.busy = true
    const o: KeyframeAnimationOptions = { duration: f.total, fill: 'forwards' }
    t.anims = [t.parts.actor.animate(f.actor, o), t.parts.lift.animate(f.lift, o), t.parts.squash.animate(f.squash, o), t.parts.shadow.animate(f.shadow, o)]
    f.lands.forEach((ms, i) => {
      this.later(ms, () => {
        onTouch(i)
      })
    })
    return new Promise((resolve) => {
      this.later(f.total, () => {
        t.busy = false
        this.landOn(t, path[path.length - 1] ?? from)
        resolve()
      })
    })
  }

  /** A flight: lifted high, dropped on `to`. */
  fly(who: string, from: Point, to: Point, ms: number, onLand: () => void): Promise<void> {
    const t = this.tokens.get(who)
    if (!t || document.hidden || this.reduced || ms <= 0) {
      if (t) this.hold(t, to)
      onLand()
      return Promise.resolve()
    }
    this.release(t)
    t.busy = true
    const f = flyFrames(from, to)
    const o: KeyframeAnimationOptions = { duration: ms, fill: 'forwards' }
    t.anims = [t.parts.actor.animate(f.actor, o), t.parts.lift.animate(f.lift, o), t.parts.squash.animate(f.squash, o), t.parts.shadow.animate(f.shadow, o)]
    this.later(ms * 0.76, onLand)
    return new Promise((resolve) => {
      this.later(ms, () => {
        t.busy = false
        this.landOn(t, to)
        resolve()
      })
    })
  }

  private plainWalk(t: Held | undefined, path: readonly Point[], stepMs: number, onTouch: (index: number) => void): Promise<void> {
    return new Promise((resolve) => {
      path.forEach((p, i) => {
        this.later((i + 1) * stepMs, () => {
          if (t) this.hold(t, p)
          onTouch(i)
          if (i === path.length - 1) {
            if (t) this.landOn(t, p)
            resolve()
          }
        })
      })
    })
  }

  private later(ms: number, fn: () => void): void {
    const id = window.setTimeout(() => {
      this.timers.delete(id)
      fn()
    }, ms)
    this.timers.add(id)
  }

  private landOn(t: Held, at: Point): void {
    t.landed = at
    // React may already be there (the director moved `shown.at` on the last step).
    if (t.rest && near(t.rest, at)) this.release(t)
  }

  private hold(t: Held, at: Point): void {
    this.release(t)
    t.landed = at
    t.anims = [t.parts.actor.animate([{ transform: atPoint(at) }, { transform: atPoint(at) }], { duration: 1, fill: 'forwards' })]
  }

  private release(t: Held): void {
    t.anims.forEach((a) => {
      a.cancel()
    })
    t.anims = []
    t.landed = null
  }

  private slide(t: Held, from: Point, to: Point): void {
    t.parts.actor.animate([{ transform: atPoint(from) }, { transform: atPoint(to) }], { duration: 280, easing: 'cubic-bezier(.22,1,.36,1)' })
  }
}
