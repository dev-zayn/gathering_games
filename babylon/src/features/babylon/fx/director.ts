import type { BabylonView, Line } from '@shared/protocol'
import type { RunEvent } from '@shared/run/types'
import { busyStore } from './busy-store'
import { momentStore } from './moment-store'
import { pulseStore } from './pulse-store'
import { createRun, Cut, type RunControl } from './run'
import { scriptFor } from './scripts'
import { sameShown, shownOf, shownStore } from './shown-store'
import { eventMs } from './timing'

// The run's director. The truth arrives at once; this plays it, one event's
// script at a time, moving `shownStore` as it goes. It never replays what a page
// opened on, hurries when lines pile up, snaps when far behind, and never hangs:
// a script is cut at three times its budget.

const SNAP = 30
/** Lines queued past this play at double speed. */
const HURRY = 4

let seen: number | null = null
let queue: Line[] = []
let latest: BabylonView | null = null
let pumping = false
let current: RunControl | null = null
/** The run a snap threw out: the truth is up, so its event must not land too. */
let abandoned: RunControl | null = null

/** The newest line this page has taken on (played, playing, queued or snapped past). */
function mark(n: number | null) {
  seen = n
  busyStore.saw(n ?? 0)
}

const newest = (lines: readonly Line[]) => lines.reduce((top, l) => Math.max(top, l.n), 0)

function snap(view: BabylonView) {
  queue = []
  mark(Math.max(seen ?? 0, newest(view.log)))
  current?.cut()
  momentStore.clear()
  pulseStore.clear()
  shownStore.snap(shownOf(view))
  busyStore.set(false)
}

/** A script at its speed; whatever it does, it ends, and its event lands. */
async function play(e: RunEvent, speed: number) {
  const view = latest
  if (!view) return
  const run = createRun(e, view, speed)
  current = run
  let timer = 0
  const timeout = new Promise<'late'>((resolve) => {
    timer = window.setTimeout(() => {
      resolve('late')
    }, (eventMs(e) * 3) / speed)
  })
  try {
    const script = scriptFor(e)(run)
    if ((await Promise.race([script, timeout])) === 'late') {
      run.cut()
      if (import.meta.env.DEV) console.warn('[theatre] script late, cut:', e.k)
    }
    // A cut script's rejection, still to come, is expected.
    script.catch(() => undefined)
  } catch (err) {
    if (!(err instanceof Cut) && import.meta.env.DEV) console.error('[theatre] script failed:', e.k, err)
    run.cut()
  } finally {
    window.clearTimeout(timer)
    current = null
  }
  // Cut by a snap, the truth is already up: landing it twice would be wrong.
  if (run === abandoned) return
  run.land()
}

async function pump() {
  if (pumping) return
  pumping = true
  busyStore.set(true)
  while (queue.length > 0) {
    if (queue.length >= SNAP || document.hidden) {
      if (latest) abandon(latest)
      break
    }
    const speed = queue.length > HURRY ? 2 : 1
    const line = queue.shift()
    if (!line) break
    await play(line.e, speed)
  }
  pumping = false
  pulseStore.clear()
  busyStore.set(false)
  if (latest) settle(latest)
}

function abandon(view: BabylonView) {
  abandoned = current
  snap(view)
}

/** With nothing left to play, the screen must be the truth. */
function settle(view: BabylonView) {
  if (seen !== null && newest(view.log) > seen) return
  const truth = shownOf(view)
  if (sameShown(shownStore.get(), truth)) return
  shownStore.snap(truth)
}

function onHidden() {
  if (document.hidden && latest && (pumping || queue.length > 0)) abandon(latest)
}

export const director = {
  /** A view from the host. The same one twice is nothing. */
  feed(view: BabylonView): void {
    latest = view
    if (view.run) shownStore.learn(view.run.deck)
    const lines = [...view.log].sort((a, b) => a.n - b.n)
    const top = newest(lines)
    // A new run on this phone starts its count again; the first view of any run is the truth.
    if (seen === null || top < seen) {
      if (seen !== null) abandon(view)
      mark(top)
      shownStore.snap(shownOf(view))
      return
    }
    const last = seen
    const fresh = lines.filter((l) => l.n > last)
    if (fresh.length === 0) {
      if (!pumping) settle(view)
      return
    }
    if (fresh[0]?.n !== last + 1 || document.hidden) {
      abandon(view)
      return
    }
    mark(top)
    queue.push(...fresh)
    if (queue.length >= SNAP) {
      abandon(view)
      return
    }
    void pump()
  },
  /** A tap on a big moment: it ends here. */
  skip(): void {
    current?.skip()
  },
  mount(): () => void {
    document.addEventListener('visibilitychange', onHidden)
    return () => {
      document.removeEventListener('visibilitychange', onHidden)
      abandoned = current
      current?.cut()
      queue = []
      mark(null)
      latest = null
      momentStore.clear()
      pulseStore.clear()
      shownStore.reset()
      busyStore.set(false)
    }
  },
}
