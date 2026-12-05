import { busyStore } from '@/features/domino/fx/busy-store'
import { realtime, roomNow } from '@/lib/realtime/connection'

// Dev builds only (`bun run dev`): `window.__autoMove()` makes this phone's next step
// (the first tile it may lay, or ready for the next round), so a browser check can walk
// a whole match; `__busy()` says whether the theatre is still playing; `__view()` is
// this phone's view.

export function installDevHooks(): void {
  Object.assign(window, {
    __busy: (): boolean => busyStore.get(),
    __view: () => roomNow()?.view ?? null,
    __autoMove(): string {
      const view = roomNow()?.view
      if (!view) return 'none'
      if (view.phase === 'round') {
        if (!view.can.next) return 'wait'
        realtime.act({ type: 'next' })
        return 'next'
      }
      if (view.phase !== 'play') return view.phase
      const play = view.can.play[0]
      if (!play) return 'wait'
      realtime.act({ type: 'play', tile: play.tile, end: play.end })
      return 'play'
    },
  })
}
