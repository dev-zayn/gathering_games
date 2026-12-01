import { afloatOf, botAttack, randomLayout } from '@shared/fleet'
import { CELLS, type Knowledge, type Layout } from '@shared/fleet/types'
import { randomInt } from '@shared/random'
import { StorageKeys } from '@/constants/storage'
import { busyStore } from '@/features/fleet/fx/busy-store'
import { realtime } from '@/lib/realtime/connection'

// Dev builds only (`bun run dev`): `window.__autoMove()` makes this phone's next move in a
// battle against the computer (ready with a random fleet, or the major's attack), read
// from the battle's save, so a browser check can walk a whole battle; `__busy()` says
// whether the theatre is still playing.

interface Saved {
  state?: {
    phase?: string
    ready?: boolean[]
    turn?: number
    know?: Knowledge[]
    uses?: { salvo: number; raid: number; blast: number }[]
    specialUsed?: boolean
    layouts?: (Layout | null)[]
    struck?: boolean[][]
    options?: { mode?: 'classic' | 'advanced' }
  }
}

export function installDevHooks(): void {
  Object.assign(window, {
    __busy: (): boolean => busyStore.get(),
    __autoMove(): string {
      const raw = localStorage.getItem(StorageKeys.solo)
      const s = raw ? (JSON.parse(raw) as Saved).state : undefined
      if (!s) return 'none'
      if (s.phase === 'setup' && !s.ready?.[0]) {
        realtime.act({ type: 'ready', layout: randomLayout(randomInt) })
        return 'ready'
      }
      if (s.phase !== 'battle' || s.turn !== 0 || !s.know?.[0]) return String(s.phase)
      const mine = s.layouts?.[0] ?? []
      const struck = s.struck?.[0] ?? Array<boolean>(CELLS).fill(false)
      const afloat = afloatOf(mine, struck)
      const attack = botAttack(s.know[0], {
        level: 'medium',
        mode: s.options?.mode ?? 'classic',
        uses: s.uses?.[0] ?? { salvo: 0, raid: 0, blast: 0 },
        afloat,
        specialUsed: s.specialUsed ?? false,
        rand: randomInt,
      })
      realtime.act({ type: 'attack', attack })
      return 'attack'
    },
  })
}
