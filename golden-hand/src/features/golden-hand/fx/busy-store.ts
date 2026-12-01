import { useSyncExternalStore } from 'react'

// Whether the director is still playing what already happened, and the newest
// line it has taken on. The keys wait for it: a decision shows only when the
// table on screen has caught up. A view reaches the screen one render before the
// director is handed its lines, so the director not playing is not yet caught up:
// `useBusy(view)` also asks whether the view's own lines have been taken on.

let busy = false
let seen = 0
const listeners = new Set<() => void>()

const tell = () => {
  listeners.forEach((l) => {
    l()
  })
}

export const busyStore = {
  get: (): boolean => busy,
  set(next: boolean): void {
    if (next === busy) return
    busy = next
    tell()
  },
  /** The director has taken on every line up to `n`. */
  saw(n: number): void {
    if (n === seen) return
    seen = n
    tell()
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

const newestOf = (log: readonly { n: number }[]): number => log.reduce((top, l) => Math.max(top, l.n), 0)

/**
 * Whether the screen is behind this view: still playing, or not yet handed the
 * lines the view came with (the render it arrives in comes before the director
 * gets them). Keys, panels and the turn alert wait for false.
 */
export function useBusy(view: { log: readonly { n: number }[] } | null): boolean {
  const n = view ? newestOf(view.log) : 0
  return useSyncExternalStore(busyStore.subscribe, () => busy || seen < n)
}
