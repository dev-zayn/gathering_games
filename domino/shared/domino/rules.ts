// Every rule of the round (RULES.md), pure: the set, the deal, who leads, what fits where,
// laying a tile, when nobody can play, and what a round is worth. The engine strings them
// into turns; the computer and the tests use the same functions.

import type { Chain, End, Kind, Play, RoundResult, Tile } from './types'

/** The highest number on a tile: a double-six set. */
export const TOP = 6
/** Tiles in a double-six set. */
export const SET_SIZE = 28

/** The 28 tiles, [0|0] to [6|6]. */
export function fullSet(): Tile[] {
  const set: Tile[] = []
  for (let a = 0; a <= TOP; a++) for (let b = a; b <= TOP; b++) set.push([a, b])
  return set
}

/** Tiles dealt to each hand: seven, but five each when three or four draw from a boneyard. */
export const handSize = (seats: number, kind: Kind): number => (kind === 'draw' && seats > 2 ? 5 : 7)

export const isDouble = (t: Tile): boolean => t[0] === t[1]
export const pips = (t: Tile): number => t[0] + t[1]
export const handPips = (hand: readonly Tile[]): number => hand.reduce((n, t) => n + pips(t), 0)
/** The same tile, whichever way round. */
export const sameTile = (a: Tile, b: Tile): boolean => (a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0])
export const has = (t: Tile, n: number): boolean => t[0] === n || t[1] === n

export const EMPTY_CHAIN: Chain = { first: null, left: [], right: [] }

/** The chain's two open numbers, or null before the first tile. */
export function endsOf(c: Chain): { left: number; right: number } | null {
  if (!c.first) return null
  const l = c.left.at(-1)
  const r = c.right.at(-1)
  return { left: l ? l[1] : c.first[0], right: r ? r[1] : c.first[1] }
}

/** Every tile on the table, in no particular order. */
export const tilesOf = (c: Chain): Tile[] => (c.first ? [c.first, ...c.left, ...c.right] : [])

export const chainLength = (c: Chain): number => (c.first ? 1 + c.left.length + c.right.length : 0)

/**
 * Who leads the round and with what. After a round someone won, they lead with any tile.
 * Otherwise the holder of the highest double opens with it; with no double dealt (a draw
 * game can do that), the holder of the heaviest tile opens with it.
 */
export function openerOf(hands: readonly (readonly Tile[])[], lastWinner: number | null): { seat: number; tile: Tile | null } {
  if (lastWinner !== null) return { seat: lastWinner, tile: null }
  let best: { seat: number; tile: Tile; rank: number } | null = null
  hands.forEach((hand, seat) => {
    for (const t of hand) {
      // A double outranks every other tile; among the rest, the heavier, then the higher half.
      const rank = isDouble(t) ? 1000 + t[0] : pips(t) * 10 + Math.max(t[0], t[1])
      if (!best || rank > best.rank) best = { seat, tile: [t[0], t[1]], rank }
    }
  })
  const found = best as { seat: number; tile: Tile } | null
  return found ? { seat: found.seat, tile: found.tile } : { seat: 0, tile: null }
}

/** The tile turned to lie on an end showing `open`: its inner number touches, the other is the new end. */
export const turned = (t: Tile, open: number): Tile => (t[0] === open ? [t[0], t[1]] : [t[1], t[0]])

/** The chain with a tile laid on an end; null when it does not fit there. */
export function place(c: Chain, t: Tile, end: End): Chain | null {
  const ends = endsOf(c)
  if (!ends) return { first: [t[0], t[1]], left: [], right: [] }
  const open = ends[end]
  if (!has(t, open)) return null
  const laid = turned(t, open)
  return end === 'left' ? { ...c, left: [...c.left, laid] } : { ...c, right: [...c.right, laid] }
}

/**
 * The plays a hand has: each tile that fits, on each end it fits, but one play when both
 * ends would come out the same (the shorter arm takes it). `lead` is the tile the round
 * must open with, if one must.
 */
export function playsOf(c: Chain, hand: readonly Tile[], lead: Tile | null = null): Play[] {
  const ends = endsOf(c)
  if (!ends) {
    const opening = lead ? hand.filter((t) => sameTile(t, lead)) : hand
    return opening.map((t) => ({ tile: [t[0], t[1]], end: 'right' }))
  }
  const shorter: End = c.left.length < c.right.length ? 'left' : 'right'
  const out: Play[] = []
  for (const t of hand) {
    const l = has(t, ends.left)
    const r = has(t, ends.right)
    if (l && r && ends.left === ends.right) out.push({ tile: [t[0], t[1]], end: shorter })
    else {
      if (l) out.push({ tile: [t[0], t[1]], end: 'left' })
      if (r) out.push({ tile: [t[0], t[1]], end: 'right' })
    }
  }
  return out
}

export const canPlay = (c: Chain, hand: readonly Tile[]): boolean => playsOf(c, hand).length > 0

/** Nobody can lay a tile and nobody can draw one: the round is blocked. */
export function blocked(c: Chain, hands: readonly (readonly Tile[])[], boneyard: number, kind: Kind): boolean {
  if (!c.first) return false
  if (kind === 'draw' && boneyard > 0) return false
  return hands.every((h) => !canPlay(c, h))
}

/** Partners in a game of teams: opposite seats. */
export const teamOf = (seat: number, teams: boolean): number | null => (teams ? seat % 2 : null)

/**
 * What a round is worth. Went out: the winner takes the pips left in every other hand (with
 * teams, in the other team's hands). Blocked: the fewest pips win (a team's two hands
 * counted together) and take the same; tied for the fewest, nobody scores.
 */
export function scoreRound(hands: readonly (readonly Tile[])[], out: number | null, teams: boolean): RoundResult {
  const counts = hands.map(handPips)
  const copy = hands.map((h) => h.map((t): Tile => [t[0], t[1]]))
  const sides = teams ? [0, 1].map((team) => counts.filter((_, s) => s % 2 === team).reduce((a, b) => a + b, 0)) : counts
  const sideOf = (seat: number) => (teams ? seat % 2 : seat)
  if (out !== null) {
    const points = sides.reduce((sum, n, side) => (side === sideOf(out) ? sum : sum + n), 0)
    return { winner: out, blocked: false, points, hands: copy, pips: counts }
  }
  const least = Math.min(...sides)
  const lowest = sides.flatMap((n, side) => (n === least ? [side] : []))
  if (lowest.length !== 1) return { winner: null, blocked: true, points: 0, hands: copy, pips: counts }
  const side = lowest[0] ?? 0
  // The winner of a team's block: the partner holding fewer pips (the seat that leads next).
  const seats = counts.flatMap((_, s) => (sideOf(s) === side ? [s] : []))
  const winner = seats.reduce((a, b) => ((counts[b] ?? 0) < (counts[a] ?? 0) ? b : a))
  const points = sides.reduce((sum, n, s) => (s === side ? sum : sum + n), 0)
  return { winner, blocked: true, points, hands: copy, pips: counts }
}

/** A bit per number a seat is known not to hold. */
export const bit = (n: number): number => 1 << n
export const lacksAll = (mask: number, ...nums: number[]): boolean => nums.every((n) => (mask & bit(n)) !== 0)
