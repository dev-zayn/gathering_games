import type { HouseRules, Kind, Target } from '@shared/domino'
import { BOT_LEVELS, CLOCKS, type BotLevel, type Clock, type DominoOptions } from '@shared/protocol'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// The last set-up picked, kept on this phone: a room's clock and computer players, the
// house rules (draw or block, the target, teams); a game on this phone's players, who they
// are and the computer's level. Sent with the start key.

export type People = 'computer' | 'friends'

export interface Setup {
  clock: Clock
  /** In a room: the computer's seats, beside the phones. */
  bots: number
  level: BotLevel
  rules: HouseRules
  /** On this phone: the seats in all. */
  players: 2 | 3 | 4
  people: People
  soloLevel: BotLevel
}

export const DEFAULT_RULES: HouseRules = { kind: 'draw', target: 100, teams: false }

const DEFAULT: Setup = { clock: 45, bots: 0, level: 'medium', rules: DEFAULT_RULES, players: 2, people: 'computer', soloLevel: 'medium' }

const KINDS: readonly Kind[] = ['draw', 'block']
const TARGETS: readonly Target[] = [0, 50, 100, 150]

const isRules = (v: unknown): v is HouseRules => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return KINDS.includes(o.kind as Kind) && TARGETS.includes(o.target as Target) && typeof o.teams === 'boolean'
}

const isSetup = (v: unknown): v is Setup => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return (
    CLOCKS.includes(o.clock as Clock) &&
    typeof o.bots === 'number' &&
    BOT_LEVELS.includes(o.level as BotLevel) &&
    BOT_LEVELS.includes(o.soloLevel as BotLevel) &&
    isRules(o.rules) &&
    (o.players === 2 || o.players === 3 || o.players === 4) &&
    (o.people === 'computer' || o.people === 'friends')
  )
}

export const setupStore = createPersistedStore<Setup>(StorageKeys.options, DEFAULT, isSetup)

export const useSetup = (): Setup => usePersisted(setupStore)

export function patchSetup(patch: Partial<Setup>): void {
  setupStore.set({ ...setupStore.get(), ...patch })
}

/** The computer's seats a room of `present` phones can still take. */
export const botsFor = (s: Setup, present: number): number => Math.max(0, Math.min(s.bots, 4 - present))

export const roomOptions = (s: Setup, present: number): DominoOptions => ({ rules: s.rules, clock: s.clock, bots: botsFor(s, present), level: s.level, local: 0, onePhone: false })

export const soloOptions = (s: Setup): DominoOptions => ({
  rules: s.rules,
  clock: 0,
  bots: s.people === 'computer' ? s.players - 1 : 0,
  level: s.soloLevel,
  local: s.people === 'friends' ? s.players - 1 : 0,
  onePhone: true,
})
