import { BOARD, DEEDS, GROUP_ORDER, GROUP_TILES, HOTEL_LEVEL, STATIONS, STATION_RENT, UTILITIES, UTILITY_TIMES, deedAt, mortgageOf, streetAt, type GroupId } from '../../../shared/data/board'
import { DECKS, type DeckId } from '../../../shared/data/cards'
import type { State } from './rules'
import { P } from './rules'

// What a player has and what it brings: pure questions about the table.

export const ownedBy = (s: State, who: string): number[] => DEEDS.filter((t) => s.tiles[t]?.owner === who)

export const levelsOf = (s: State, g: GroupId): number[] => GROUP_TILES[g].map((t) => s.tiles[t]?.level ?? 0)

export const hasSet = (s: State, who: string, g: GroupId): boolean => GROUP_TILES[g].every((t) => s.tiles[t]?.owner === who)

export const groupBuilt = (s: State, g: GroupId): boolean => levelsOf(s, g).some((l) => l > 0)

export const groupMortgaged = (s: State, g: GroupId): boolean => GROUP_TILES[g].some((t) => s.tiles[t]?.mortgaged === true)

/** Is this deed part of a whole colour group of theirs? */
export function inSet(s: State, who: string, tile: number): boolean {
  const st = streetAt(tile)
  return st ? hasSet(s, who, st.group) : false
}

export const groupsHeld = (s: State, who: string): GroupId[] => GROUP_ORDER.filter((g) => hasSet(s, who, g))

/** May change hands in a trade: owned, and nothing built in its colour. */
export function isTradable(s: State, tile: number): boolean {
  if (!s.tiles[tile]) return false
  const st = streetAt(tile)
  return !st || !groupBuilt(s, st.group)
}

const countOf = (s: State, who: string, tiles: readonly number[]): number => tiles.filter((t) => s.tiles[t]?.owner === who).length

export const stationsOf = (s: State, who: string): number => countOf(s, who, STATIONS)
export const utilitiesOf = (s: State, who: string): number => countOf(s, who, UTILITIES)

export const stationRent = (s: State, owner: string): number => STATION_RENT[stationsOf(s, owner)] ?? 0
export const utilityTimes = (s: State, owner: string): number => UTILITY_TIMES[utilitiesOf(s, owner)] ?? 0

/** A street's rent now: the bare rent doubles on a whole, unmortgaged set. */
export function streetRent(s: State, tile: number): number {
  const st = streetAt(tile)
  const t = s.tiles[tile]
  if (!st || !t) return 0
  if (t.level > 0) return st.rent[t.level] ?? 0
  const bare = st.rent[0]
  return hasSet(s, t.owner, st.group) && !groupMortgaged(s, st.group) ? bare * 2 : bare
}

/** The bank's half of what is built on a space. */
function halfBuilt(tile: number, level: number): number {
  const st = streetAt(tile)
  return st ? (st.build / 2) * level : 0
}

/** All they could raise by selling and mortgaging everything, cash included. */
export function raisable(s: State, who: string): number {
  let total = P(s, who).cash
  for (const tile of ownedBy(s, who)) {
    const t = s.tiles[tile]
    const d = deedAt(tile)
    if (!t || !d) continue
    total += halfBuilt(tile, t.level)
    if (!t.mortgaged) total += mortgageOf(d)
  }
  return total
}

/** Cash + deeds at price (mortgaged at the mortgage) + buildings at cost. */
export function worth(s: State, who: string): number {
  let total = P(s, who).cash
  for (const tile of ownedBy(s, who)) {
    const t = s.tiles[tile]
    const d = deedAt(tile)
    if (!t || !d) continue
    total += t.mortgaged ? mortgageOf(d) : d.price
    const st = streetAt(tile)
    if (st) total += st.build * t.level
  }
  return total
}

/** Cash not promised to the bid they are leading. */
/** What this player owes and has not paid yet. */
export const owedBy = (s: State, who: string): number => s.debts.reduce((sum, d) => sum + (d.who === who ? d.amount : 0), 0)

/** Cash free to spend: not promised to an auction they lead, not owed. A debtor builds, lifts and bids nothing till it is paid. */
export function spendable(s: State, who: string): number {
  const held = s.auction?.high?.who === who ? s.auction.high.amount : 0
  return P(s, who).cash - held - owedBy(s, who)
}

export const isStreet = (tile: number): boolean => BOARD[tile]?.kind === 'street'

/** Houses and hotels of a player, for the repairs. */
export function buildingsOf(s: State, who: string): { houses: number; hotels: number } {
  let houses = 0
  let hotels = 0
  for (const tile of ownedBy(s, who)) {
    const level = s.tiles[tile]?.level ?? 0
    if (level === HOTEL_LEVEL) hotels += 1
    else houses += level
  }
  return { houses, hotels }
}

const jailCardOf = (deck: DeckId): number => DECKS[deck].findIndex((c) => c.effect.k === 'jailFree')

/** A get-out-of-jail card goes back under its deck. */
export function returnCard(s: State, deck: DeckId): void {
  s.decks[deck].push(jailCardOf(deck))
}
