import { botAction } from '@shared/run'
import type { Run } from '@shared/run/types'
import { StorageKeys } from '@/constants/storage'
import { busyStore } from '@/features/golden-hand/fx/busy-store'
import { realtime } from '@/lib/realtime/connection'

// Dev builds only (`bun run dev`): `window.__botMove()` makes the bot's move in the run on
// this phone alone, read from its save, so a browser check can walk a whole run.

export function installDevHooks(): void {
  Object.assign(window, {
    /** The theatre is still playing. */
    __busy: (): boolean => busyStore.get(),
    __botMove(): string {
      const raw = localStorage.getItem(StorageKeys.solo)
      const run = raw ? (JSON.parse(raw) as { state?: { runs?: Record<string, Run> } }).state?.runs?.solo : undefined
      if (!run) return 'no run'
      const action = botAction(run)
      realtime.act(action)
      return action.type
    },
  })
}
