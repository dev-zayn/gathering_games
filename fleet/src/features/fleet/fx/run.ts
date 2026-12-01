import { createElement, type ComponentType } from 'react'
import type { FleetEvent, FleetView } from '@shared/protocol'
import { shownStore } from './shown-store'
import { momentStore, type Layer } from './moment-store'

// One event's playing: its clock (scaled by the director's speed), what it put
// on screen, and the one moment the event lands on the table. A script is
// written at normal speed, in its own time; a tap jumps it to the end, and a cut
// (the page hidden, a timeout) throws it out at its next wait.

export class Cut extends Error {}

export interface Run {
  readonly e: FleetEvent
  readonly me: string
  /** The newest view: the players' names and sides.
   *  (`me` is this phone's player id.) */
  readonly view: FleetView
  readonly speed: number
  readonly skipped: boolean
  /** A script's ms in this run's real ms. */
  t: (ms: number) => number
  wait: (ms: number) => Promise<void>
  /** Waits for a promise (a slide), never longer than `ms`. */
  until: (p: Promise<unknown>, ms: number) => Promise<void>
  /** Does something `ms` from now, unless the run is skipped or cut first. */
  cue: (ms: number, fn: () => void) => void
  /** Puts a moment on an overlay; it leaves by itself after `lifeMs`. */
  show: <P extends object>(layer: Layer, comp: ComponentType<P>, props: P, lifeMs: number, opts?: { skippable?: boolean }) => number
  hide: (id: number) => void
  /** The event lands on the table: `shownStore`, once. */
  land: () => void
}

export interface RunControl extends Run {
  skip: () => void
  cut: () => void
}

let nextRun = 1

/** A skip this soon after a run began is the tail of the tap that started it (its click), not a wish to skip, ms. */
const DEAF_MS = 450

export function createRun(e: FleetEvent, me: string, view: FleetView, speed: number): RunControl {
  const id = nextRun++
  const born = performance.now()
  const wakes = new Set<() => void>()
  const cues = new Set<number>()
  let landed = false
  let skipped = false
  let cut = false

  const t = (ms: number) => ms / speed

  const wait = (ms: number) =>
    new Promise<void>((resolve, reject) => {
      if (cut) {
        reject(new Cut())
        return
      }
      if (skipped || ms <= 0) {
        resolve()
        return
      }
      const wake = () => {
        window.clearTimeout(timer)
        wakes.delete(wake)
        if (cut) reject(new Cut())
        else resolve()
      }
      const timer = window.setTimeout(wake, t(ms))
      wakes.add(wake)
    })

  const clearCues = () => {
    cues.forEach((c) => {
      window.clearTimeout(c)
    })
    cues.clear()
  }

  const wakeAll = () => {
    ;[...wakes].forEach((w) => {
      w()
    })
  }

  return {
    e,
    me,
    view,
    speed,
    get skipped() {
      return skipped
    },
    t,
    wait,
    until: async (p, ms) => {
      await Promise.race([p.catch(() => undefined), wait(ms)])
      if (cut) throw new Cut()
    },
    cue(ms, fn) {
      if (cut || skipped) return
      const c = window.setTimeout(() => {
        cues.delete(c)
        try {
          fn()
        } catch {
          // A cue is garnish; the script goes on.
        }
      }, t(ms))
      cues.add(c)
    },
    show(layer, comp, props, lifeMs, opts) {
      if (cut || skipped) return 0
      return momentStore.add(layer, createElement(comp, props), id, t(lifeMs), opts?.skippable ?? false)
    },
    hide(momentId) {
      momentStore.remove(momentId)
    },
    land() {
      if (landed) return
      landed = true
      shownStore.apply(e, view.you, view.options.mode === 'advanced' ? 3 : 1)
    },
    skip() {
      // Only a run with a skippable moment still up: a late tap must not skip the event after it.
      if (skipped || cut || performance.now() - born < DEAF_MS || !momentStore.get().some((m) => m.run === id && m.skippable)) return
      skipped = true
      clearCues()
      momentStore.skip(id)
      wakeAll()
    },
    cut() {
      if (cut) return
      cut = true
      clearCues()
      momentStore.clearRun(id)
      wakeAll()
    },
  }
}
