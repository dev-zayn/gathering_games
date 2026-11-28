import { expect } from 'bun:test'
import { isRefusal, type Ctx } from '@engine/engine'
import { monopoly } from '@engine/games/monopoly'
import { tidy } from '@engine/games/monopoly/flow'
import { blank, type State } from '@engine/games/monopoly/rules'
import { DECKS, type DeckId } from '@shared/data/cards'
import { GROUP_ORDER, GROUP_TILES, HOTELS, HOTEL_LEVEL, HOUSES, streetAt, type GroupId } from '@shared/data/board'
import { DEFAULT_OPTIONS, type MonoEvent, type MonopolyOptions, type MonopolyView } from '@shared/protocol'
import { setRandomSource } from '@shared/random'
import { applyEvent, shownOf } from '@shared/shown'

// A table without phones: the engine driven move by move, the way the host's
// table drives it (every move, then `settle`). Every helper move also replays
// its events over the table as it was, and demands the truth at the end.

export const NAMES: Record<string, string> = { a: 'علي', b: 'بشير', c: 'جاسم', d: 'دنيا', e: 'إيمان', f: 'فرح', g: 'غيث', h: 'حسن' }

export const T0 = 1_000_000

export function ctxOf(ids: readonly string[], now = T0, connected: readonly string[] = ids, hostId = ids[0] ?? ''): Ctx {
  return { ids, names: NAMES, connected: new Set(connected), hostId, now }
}

const humansOf = (s: State): string[] => s.seats.filter((id) => !id.startsWith('bot:'))

/** Every step's events replayed over the view before it give the view after it. */
export function expectReplays(before: State, after: State, now: number): void {
  const ids = humansOf(after)
  const ctx = ctxOf(ids, now)
  const me = ids[0] ?? ''
  const shown = shownOf(monopoly.view(before, ctx, me).view)
  for (const line of after.log) if (line.n > before.n) applyEvent(shown, line.e)
  expect(shown).toEqual(shownOf(monopoly.view(after, ctx, me).view))
}

/** The clock for a test move: past the theatre and past any rent's hold. */
const later = (s: State): number => Math.max(s.now, s.busyUntil, ...s.rents.map((r) => r.holdUntil)) + 1

/** A move that must be taken, then the table settles. */
export function act(s: State, me: string, action: Record<string, unknown>, now = later(s), connected?: readonly string[]): State {
  const ctx = ctxOf(humansOf(s), now, connected)
  const next = monopoly.act(s, ctx, me, action)
  if (isRefusal(next)) throw new Error(`${me} ${JSON.stringify(action)} refused: ${next.error}`)
  const settled = monopoly.settle(next, ctx)
  expectReplays(s, settled, now)
  expectSound(settled)
  return settled
}

/** A move that must be refused: the refusal's words. */
export function refusal(s: State, me: string, action: Record<string, unknown>, now = later(s)): string {
  const next = monopoly.act(s, ctxOf(humansOf(s), now), me, action)
  if (!isRefusal(next)) throw new Error(`${me} ${JSON.stringify(action)} was let through`)
  return next.error
}

/** The host's clock firing at `now`. */
export function tick(s: State, now: number, connected?: readonly string[]): State {
  const ctx = ctxOf(humansOf(s), now, connected)
  if (!monopoly.wake) throw new Error('no clock')
  const next = monopoly.settle(monopoly.wake(s, ctx), ctx)
  expectReplays(s, next, now)
  expectSound(next)
  return next
}

export function viewOf(s: State, me: string, now = later(s), connected?: readonly string[]): MonopolyView {
  return monopoly.view(s, ctxOf(humansOf(s), now, connected), me).view
}

export const ringOf = (s: State, me: string, now = later(s)): string | null => monopoly.view(s, ctxOf(humansOf(s), now), me).yourTurn

/** Events since the state `s` as it was. */
export const since = (before: State, after: State): MonoEvent[] => after.log.filter((l) => l.n > before.n).map((l) => l.e)

export const kinds = (before: State, after: State): string[] => since(before, after).map((e) => e.k)

interface TableSpec {
  options?: Partial<MonopolyOptions>
  cash?: Record<string, number>
  turn?: string
}

/** A game already under way: the players in order, tokens picked, the first to roll. */
export function table(ids: readonly string[], { options = {}, cash = {}, turn }: TableSpec = {}): State {
  setRandomSource(null)
  const s = blank({ ...DEFAULT_OPTIONS, ...options }, ids, T0)
  s.decks = { chance: DECKS.chance.map((_, i) => i), chest: DECKS.chest.map((_, i) => i) }
  ids.forEach((id, i) => {
    const p = s.p[id]
    if (!p) return
    p.token = (['tuktuk', 'istikan', 'dallah', 'fish', 'boat', 'camel', 'palm', 'pigeon'] as const)[i] ?? null
    p.cash = cash[id] ?? p.cash
  })
  s.phase = 'play'
  s.step = 'roll'
  s.round = 1
  s.turn = turn ?? ids[0] ?? null
  // The clocks start as the table would have them.
  tidy(s)
  return s
}

/** Hands a deed over by decree, buildings taken from the supply. */
export function own(s: State, who: string, tiles: readonly number[], level = 0, mortgaged = false): void {
  for (const tile of tiles) {
    s.tiles[tile] = { owner: who, level, mortgaged }
    if (level === HOTEL_LEVEL) s.hotels -= 1
    else s.houses -= level
  }
}

/** Puts this many houses out of the box, on streets of someone not at the table. */
export function soakHouses(s: State, count: number): void {
  let left = count
  for (const tile of [31, 32, 34, 26, 27, 29, 21, 23, 24, 16, 18, 19, 11, 13, 14]) {
    const level = Math.min(4, left)
    if (level === 0) break
    s.tiles[tile] = { owner: 'nobody', level, mortgaged: false }
    left -= level
    s.houses -= level
  }
  wholeSets(s)
}

/** Whoever holds a street by decree holds its whole colour, as a built street must. */
function wholeSets(s: State): void {
  for (const g of GROUP_ORDER) {
    const owner = GROUP_TILES[g].map((t) => s.tiles[t]?.owner).find((o) => o === 'nobody')
    if (owner) for (const t of GROUP_TILES[g]) s.tiles[t] ??= { owner, level: 0, mortgaged: false }
  }
}

/** Puts this many hotels out of the box, the same way. */
export function soakHotels(s: State, count: number): void {
  for (const tile of [31, 32, 34, 26, 27, 29, 21, 23, 24, 16, 18, 19, 11, 13, 14].slice(0, count)) {
    s.tiles[tile] = { owner: 'nobody', level: HOTEL_LEVEL, mortgaged: false }
    s.hotels -= 1
  }
  wholeSets(s)
}

/** The deck, its next card on top. */
export function topCard(s: State, deck: DeckId, card: number): void {
  s.decks[deck] = [card, ...s.decks[deck].filter((c) => c !== card)]
}

/** Loads the dice: each number is the next die's face. Anything else asked of the source is a test's mistake. */
export function dice(...faces: number[]): void {
  const queue = [...faces]
  setRandomSource((n) => {
    const f = queue.shift()
    if (f === undefined) throw new Error('the dice ran out')
    if (n !== 6) throw new Error(`asked for ${String(n)}`)
    return f - 1
  })
}

export const fairDice = (): void => {
  setRandomSource(null)
}

/** Moves a token by decree. */
export function put(s: State, who: string, tile: number): void {
  const p = s.p[who]
  if (p) p.at = tile
}

export const cashOf = (s: State, id: string): number => s.p[id]?.cash ?? 0

export const levelOf = (s: State, tile: number): number => s.tiles[tile]?.level ?? 0

/** Every rule the table must hold after every step; `uneven`: groups a hotel broke short, allowed to spread until they even out. */
export function soundness(s: State, uneven: ReadonlySet<GroupId> = new Set()): string | null {
  let houses = 0
  let hotels = 0
  for (const t of s.tiles) {
    if (!t) continue
    if (t.level === HOTEL_LEVEL) hotels += 1
    else houses += t.level
  }
  if (houses + s.houses !== HOUSES) return `houses ${String(houses)} + ${String(s.houses)}`
  if (hotels + s.hotels !== HOTELS) return `hotels ${String(hotels)} + ${String(s.hotels)}`
  if (s.houses < 0 || s.hotels < 0) return 'negative supply'
  if (s.pot < 0) return 'negative pot'
  for (const id of s.seats) {
    const p = s.p[id]
    if (!p) return `no player ${id}`
    if (p.cash < 0) return `${id} cash ${String(p.cash)}`
    if (s.out.includes(id)) {
      if (p.cash !== 0) return `${id} out with cash`
      if (p.cards.length > 0) return `${id} out with cards`
      if (s.tiles.some((t) => t?.owner === id)) return `${id} out with deeds`
    }
  }
  for (const g of GROUP_ORDER) {
    const tiles = GROUP_TILES[g]
    const levels = tiles.map((t) => s.tiles[t]?.level ?? 0)
    const built = levels.some((l) => l > 0)
    if (!built) continue
    const owner = s.tiles[tiles[0] ?? 0]?.owner
    if (!tiles.every((t) => s.tiles[t]?.owner === owner)) return `${g} built without the whole set`
    if (tiles.some((t) => s.tiles[t]?.mortgaged)) return `${g} built and mortgaged`
    if (Math.max(...levels) - Math.min(...levels) > 1 && !uneven.has(g)) return `${g} uneven ${levels.join()}`
  }
  for (const deck of ['chance', 'chest'] as const) {
    const size = DECKS[deck].length
    const held = s.seats.flatMap((id) => s.p[id]?.cards ?? []).filter((d) => d === deck).length
    if (held > 1) return `${String(held)} ${deck} jail cards`
    if (s.decks[deck].length + held !== size) return `${deck} has ${String(s.decks[deck].length)} with ${String(held)} held`
    if (new Set(s.decks[deck]).size !== s.decks[deck].length) return `${deck} has a duplicate`
    const jailCard = DECKS[deck].findIndex((c) => c.effect.k === 'jailFree')
    if (s.decks[deck].includes(jailCard) === (held > 0)) return `${deck} jail card in two places or none`
  }
  return null
}

/** The set of groups a hotel broke short, kept up to date from a step's events. */
export function noteUneven(uneven: Set<GroupId>, after: State, events: readonly MonoEvent[]): void {
  for (const e of events) {
    if (e.k === 'level' && e.was === HOTEL_LEVEL && e.level < 4) {
      const st = streetAt(e.tile)
      if (st) uneven.add(st.group)
    }
  }
  for (const g of [...uneven]) {
    const levels = GROUP_TILES[g].map((t) => after.tiles[t]?.level ?? 0)
    if (Math.max(...levels) - Math.min(...levels) <= 1) uneven.delete(g)
  }
}

const brokenInTest = new Set<GroupId>()
for (const g of GROUP_ORDER) brokenInTest.add(g)

/** Scenario tests set odd levels by decree on purpose: the even rule is checked by its own tests. */
function expectSound(s: State): void {
  expect(soundness(s, brokenInTest)).toBeNull()
}
