// The table as a phone is showing it. A view is the truth now; the screen is
// behind it while the theatre plays, so the director keeps a `Shown` and moves
// it one event at a time. A test replays every game's events over this and
// demands the truth at the end: an event missing from the log is a bug.

import { HOTEL_LEVEL } from './data/board'
import { BANK, POT, type Dice, type MonoEvent, type MonopolyView } from './protocol'
import type { TokenId } from './data/tokens'

export interface ShownTile {
  owner: string
  level: number
  mortgaged: boolean
}

export interface Shown {
  tokens: Record<string, TokenId | null>
  at: Record<string, number>
  cash: Record<string, number>
  jail: Record<string, boolean>
  out: Record<string, boolean>
  jailCards: Record<string, number>
  tiles: Record<number, ShownTile>
  houses: number
  hotels: number
  pot: number
  dice: Dice | null
  turn: string | null
  round: number
}

export function shownOf(v: MonopolyView): Shown {
  const s: Shown = { tokens: {}, at: {}, cash: {}, jail: {}, out: {}, jailCards: {}, tiles: {}, houses: v.houses, hotels: v.hotels, pot: v.pot, dice: v.dice, turn: v.turn, round: v.round }
  for (const p of v.players) {
    s.tokens[p.id] = p.token
    s.at[p.id] = p.tile
    s.cash[p.id] = p.cash
    s.jail[p.id] = p.jail !== null
    s.out[p.id] = p.out
    s.jailCards[p.id] = p.jailCards
  }
  for (const t of v.tiles) s.tiles[t.tile] = { owner: t.owner, level: t.level, mortgaged: t.mortgaged }
  return s
}

/** Moves a `Shown` over one event, in place. */
export function applyEvent(s: Shown, e: MonoEvent): void {
  switch (e.k) {
    case 'picked':
      s.tokens[e.who] = e.token
      return
    case 'turn':
      s.turn = e.who
      s.round = e.round
      return
    case 'roll':
    case 'jailTry':
    case 'orderRoll':
      s.dice = e.dice
      return
    case 'move':
      s.at[e.who] = e.to
      return
    case 'cash':
      if (e.from === POT) s.pot -= e.amount
      else if (e.from !== BANK) s.cash[e.from] = (s.cash[e.from] ?? 0) - e.amount
      if (e.to === POT) s.pot += e.amount
      else if (e.to !== BANK) s.cash[e.to] = (s.cash[e.to] ?? 0) + e.amount
      return
    case 'bought':
      s.tiles[e.tile] = { owner: e.who, level: 0, mortgaged: false }
      return
    case 'auctionWon':
      if (e.lot.kind === 'deed') s.tiles[e.lot.tile] = { owner: e.who, level: 0, mortgaged: false }
      return
    case 'deed': {
      if (e.to === null) {
        // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
        delete s.tiles[e.tile]
        return
      }
      const t = s.tiles[e.tile]
      s.tiles[e.tile] = { owner: e.to, level: t?.level ?? 0, mortgaged: t?.mortgaged ?? false }
      return
    }
    case 'jailCard':
      s.jailCards[e.who] = (s.jailCards[e.who] ?? 0) + e.delta
      return
    case 'jailed':
      s.jail[e.who] = true
      s.at[e.who] = 10
      return
    case 'released':
      s.jail[e.who] = false
      return
    case 'level': {
      const t = s.tiles[e.tile]
      if (t) t.level = e.level
      // A hotel takes the four houses back; breaking one hands up to four out.
      const houses = (l: number) => (l === HOTEL_LEVEL ? 0 : l)
      const hotels = (l: number) => (l === HOTEL_LEVEL ? 1 : 0)
      s.houses -= houses(e.level) - houses(e.was)
      s.hotels -= hotels(e.level) - hotels(e.was)
      return
    }
    case 'mortgaged': {
      const t = s.tiles[e.tile]
      if (t) t.mortgaged = e.on
      return
    }
    case 'bankrupt':
      s.out[e.who] = true
      return
    default:
      return
  }
}
