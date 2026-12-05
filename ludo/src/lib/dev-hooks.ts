import { busyStore } from '@/features/ludo/fx/busy-store'
import { realtime, roomNow } from '@/lib/realtime/connection'

// Dev builds only (`bun run dev`): `window.__autoMove()` makes this phone's next step
// (a roll, or the first pawn it may move), so a browser check can walk a whole game;
// `__busy()` says whether the theatre is still playing; `__view()` is this phone's view.

export function installDevHooks(): void {
  Object.assign(window, {
    __busy: (): boolean => busyStore.get(),
    __view: () => roomNow()?.view ?? null,
    __autoMove(): string {
      const view = roomNow()?.view
      if (view?.phase !== 'play') return view?.phase ?? 'none'
      if (view.can.roll) {
        realtime.act({ type: 'roll' })
        return 'roll'
      }
      const pawn = view.can.move[0]
      if (pawn === undefined) return 'wait'
      realtime.act({ type: 'move', pawn })
      return 'move'
    },
  })
}
