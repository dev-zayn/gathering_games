// The focused space, kept apart from React's tree so a layer alone reacts to it.

let tile: number | null = null
const listeners = new Set<() => void>()

export const focusStore = {
  get: (): number | null => tile,
  set: (next: number | null): void => {
    if (next === tile) return
    tile = next
    listeners.forEach((l) => {
      l()
    })
  },
  subscribe: (l: () => void): (() => void) => {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}
