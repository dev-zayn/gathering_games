import { BOT_LEVELS, CLOCK_IDS, type BotLevel, type ChessOptions, type ClockId } from '@shared/protocol'
import type { Side } from '@shared/chess/types'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// The last set-up picked, kept on this phone: the room's clock and colours, and
// the game against the computer's level and side. Sent with the start key.

export interface Setup {
  clock: ClockId
  white: ChessOptions['white']
  level: BotLevel
  side: Side | 'random'
  /** The clock for a game on this phone (against the computer, or passed between two). */
  soloClock: ClockId
}

const DEFAULT: Setup = { clock: '10+5', white: 'random', level: 'medium', side: 'w', soloClock: 'none' }

const isSetup = (v: unknown): v is Setup => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return (
    CLOCK_IDS.includes(o.clock as ClockId) &&
    CLOCK_IDS.includes(o.soloClock as ClockId) &&
    (o.white === 'host' || o.white === 'guest' || o.white === 'random') &&
    BOT_LEVELS.includes(o.level as BotLevel) &&
    (o.side === 'w' || o.side === 'b' || o.side === 'random')
  )
}

export const setupStore = createPersistedStore<Setup>(StorageKeys.options, DEFAULT, isSetup)

export const useSetup = (): Setup => usePersisted(setupStore)

export const patchSetup = (patch: Partial<Setup>): void => {
  setupStore.set((o) => ({ ...o, ...patch }))
}

/** A room's game. */
export const roomOptions = (s: Setup): ChessOptions => ({ clock: s.clock, white: s.white, bot: null, local: false })

/** Against the computer on this phone. */
export const botOptions = (s: Setup): ChessOptions => ({ clock: s.soloClock, white: 'random', bot: { level: s.level, side: s.side }, local: false })

/** Two passing this phone. */
export const localOptions = (s: Setup): ChessOptions => ({ clock: s.soloClock, white: 'random', bot: null, local: true })
