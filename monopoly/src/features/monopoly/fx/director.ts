import { eventMs, paceOf } from '@shared/timing'
import { shownOf } from '@shared/shown'
import type { Line, MonoEvent, MonopolyView } from '@shared/protocol'
import { shownStore } from '../stage/shown-store'
import { stage } from '../stage/controls'
import { busyStore } from './busy-store'
import { freshShown } from './lib/fresh-shown'
import { sameShown } from './lib/same-shown'
import { momentStore } from './moment-store'
import { createRun, Cut, type RunControl } from './run'
import { scriptFor } from './scripts'

// The table's director. The truth arrives at once; this plays it, one event's
// script at a time, moving `shownStore` as it goes. It never replays what a page
// opened on, never falls behind for long (a page behind the table's clock plays
// faster until it has caught up, one far behind snaps), and never hangs: a script
// is cut at three times its budget.

/** A page opened on a game this young still plays its first lines. */
const FIRST_LINES = 8
const SNAP = 30
/** How far behind the table a page may run before it hurries, ms: a script's own slack, a computer's quick build. */
const SLACK = 1500
/** Never faster than this to catch up: past it nothing can be followed. */
const MOST = 3

/** Host epoch ms minus this phone's: the table's clock (`busyUntil`) on this phone. */
let clockOffset = 0

let seen: number | null = null
let queue: Line[] = []
let latest: MonopolyView | null = null
let me = ''
let pumping = false
let current: RunControl | null = null
/** The run a snap threw out: the truth is up, so its event must not land too. */
let abandoned: RunControl | null = null

/** The newest line this page has taken on (played, playing, queued or snapped past). */
function mark(n: number | null) {
  seen = n
  busyStore.saw(n ?? 0)
}

const isBot = (id: string | null) => latest?.players.some((p) => p.id === id && p.bot) ?? false

/** What is still queued, at the table's own pace (a computer's turn at its), ms. */
function queuedMs(): number {
  let turn = shownStore.get().turn
  let ms = 0
  for (const { e } of queue) {
    if (e.k === 'turn') turn = e.who
    ms += eventMs(e) / paceOf(e, isBot(turn))
  }
  return ms
}

/**
 * The table's pace while this page keeps up: the host's `busyUntil` is when every phone, playing
 * at it, is done. Behind that by more than the slack (the page was busy, a frame came late), it
 * plays just fast enough to be done by then, never more than three times over.
 */
function speedFor(): number {
  if (!latest) return 1
  const need = queuedMs()
  const left = Math.max(0, latest.busyUntil - (Date.now() + clockOffset))
  if (need - left <= SLACK) return 1
  return Math.min(MOST, need / (left + SLACK))
}

const newest = (lines: readonly Line[]) => lines.reduce((top, l) => Math.max(top, l.n), 0)

function snap(view: MonopolyView) {
  queue = []
  mark(Math.max(seen ?? 0, newest(view.log)))
  current?.cut()
  momentStore.clear()
  shownStore.snap(shownOf(view))
  busyStore.set(false)
  void stage.overview(0)
}

/** The first view this page sees: the truth at once, unless the game is just starting. */
function open(view: MonopolyView, lines: readonly Line[]) {
  const last = newest(lines)
  if (!document.hidden && lines[0]?.n === 1 && last <= FIRST_LINES) {
    shownStore.snap(freshShown(view))
    mark(last)
    queue = [...lines]
    void pump()
    return
  }
  mark(last)
  shownStore.snap(shownOf(view))
}

/** A script at its speed; whatever it does, it ends, and its event lands. */
async function play(e: MonoEvent, speed: number) {
  const view = latest
  if (!view) return
  const run = createRun(e, me, view, speed)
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
    const hurry = speedFor()
    const line = queue.shift()
    if (!line) break
    await play(line.e, hurry * paceOf(line.e, isBot(shownStore.get().turn)))
  }
  pumping = false
  busyStore.set(false)
  if (latest) settle(latest)
}

function abandon(view: MonopolyView) {
  abandoned = current
  snap(view)
}

/** With nothing left to play, the screen must be the truth. */
function settle(view: MonopolyView) {
  if (seen !== null && newest(view.log) > seen) return
  const truth = shownOf(view)
  if (sameShown(shownStore.get(), truth)) return
  if (import.meta.env.DEV && view.log.length > 0) console.warn('[theatre] the table played differs from the truth', shownStore.get(), truth)
  shownStore.snap(truth)
}

function onHidden() {
  if (document.hidden && latest && (pumping || queue.length > 0)) abandon(latest)
}

export const director = {
  /** The host's clock against this phone's, for `busyUntil`. */
  clock(offset: number): void {
    clockOffset = offset
  },
  /** A view from the host. The same one twice is nothing. */
  feed(view: MonopolyView, who: string): void {
    latest = view
    me = who
    const lines = [...view.log].sort((a, b) => a.n - b.n)
    const top = newest(lines)
    // A new game in the same round starts its count again.
    if (seen === null || top < seen) {
      if (seen !== null) abandon(view)
      mark(null)
      open(view, lines)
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
  /** A tap on a big moment: it ends here; the engine's clock is not moved. */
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
      busyStore.set(false)
    }
  },
}
