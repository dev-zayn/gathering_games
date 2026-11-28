// What the host's phone and the others say about the game: the options, the
// moves, the events (every change of the table, in order) and each phone's
// view. A view is under the relay's 16 KiB frame: keep it small.

import type { DeckId } from './data/cards'
import type { GroupId } from './data/board'
import type { TokenId } from './data/tokens'
import type { OnlineGameId } from './games'

export interface MonopolyOptions {
  /** `ask`: the box's rule, the owner must ask before the next roll. `auto`: the bank collects it. */
  rent: 'ask' | 'auto'
  /** Minutes; 0 = the box's way, to the last player standing (the platform still ends a round at two hours). When it runs out the richest wins. */
  limitMin: 0 | 30 | 60 | 90
  /** A house rule by the page's own word: taxes and fines pile up in the garage, the next to park takes them. */
  pot: boolean
  /** A house rule by the page's own word: landing exactly on انطلق pays 400. */
  goDouble: boolean
  /** Two random deeds each, free, to get to the trading sooner. */
  quickStart: boolean
  /** Computer players filling seats. */
  bots: number
}

export const DEFAULT_OPTIONS: MonopolyOptions = { rent: 'ask', limitMin: 0, pot: false, goDouble: false, quickStart: false, bots: 0 }

export type Dice = readonly [number, number]

/** Who money moves between: a player's id, the bank, or the garage's pot. */
export type Party = string // player id | 'bank' | 'pot'
export const BANK = 'bank'
export const POT = 'pot'

export type CashWhy = 'go' | 'rent' | 'buy' | 'tax' | 'card' | 'auction' | 'build' | 'sell' | 'mortgage' | 'unmortgage' | 'trade' | 'bail' | 'bankrupt' | 'pot'

/** What is under the hammer: a deed, or one of the last buildings in a shortage. */
export type Lot = { kind: 'deed'; tile: number } | { kind: 'house' | 'hotel'; group: GroupId }

export type MonoEvent =
  | { k: 'picked'; who: string; token: TokenId }
  /** The roll for who goes first. */
  | { k: 'orderRoll'; who: string; dice: Dice }
  /** Ties roll again: these players. */
  | { k: 'orderTie'; who: string[] }
  /** The order of play, first player first. */
  | { k: 'orderSet'; order: string[] }
  | { k: 'turn'; who: string; round: number }
  /** `streak`: doubles in a row so far this turn. */
  /** `rent`: the utility card's throw for its rent, outside the turn's own rolls and doubles. */
  | { k: 'roll'; who: string; dice: Dice; doubles: boolean; streak: number; rent?: true }
  /** `steps` signed: forward along the board, negative is backwards. `why` tells a card's walk from the dice's. */
  | { k: 'move'; who: string; from: number; to: number; steps: number; why: 'dice' | 'card' }
  /** Came to rest on a space that does nothing by itself (camera, a word). */
  | { k: 'land'; who: string; tile: number }
  | { k: 'cash'; from: Party; to: Party; amount: number; why: CashWhy; tile?: number }
  /** On an unowned deed: the player's choice opens. */
  | { k: 'offerBuy'; who: string; tile: number }
  | { k: 'bought'; who: string; tile: number; price: number }
  | { k: 'declined'; who: string; tile: number }
  | { k: 'auctionOpen'; lot: Lot; min: number }
  | { k: 'bid'; who: string; amount: number }
  | { k: 'bidPass'; who: string }
  /** The hammer: `who` pays `amount`. A deed changes hands in this event; a building lands in a `level`. */
  | { k: 'auctionWon'; who: string; amount: number; lot: Lot }
  | { k: 'auctionVoid'; lot: Lot }
  /** A deed changing hands outside a purchase; `to` null: back to the bank. */
  | { k: 'deed'; tile: number; to: string | null; why: 'trade' | 'bankrupt' | 'deal' | 'resign' }
  /** Rent owed. `ask`: the owner must ask (a `rentAsked` or `rentMissed` follows); otherwise money follows. */
  | { k: 'rentDue'; tile: number; owner: string; payer: string; amount: number; ask: boolean; times?: number }
  | { k: 'rentAsked'; tile: number; owner: string; payer: string; amount: number }
  | { k: 'rentMissed'; tile: number; owner: string; payer: string; amount: number }
  | { k: 'card'; who: string; deck: DeckId; card: number }
  /** A get-out-of-jail card gained (+1) or used or given (−1). */
  | { k: 'jailCard'; who: string; deck: DeckId; delta: 1 | -1 }
  | { k: 'jailed'; who: string; why: 'tile' | 'card' | 'doubles' }
  /** A try for doubles in jail. */
  | { k: 'jailTry'; who: string; dice: Dice; ok: boolean; tries: number }
  | { k: 'released'; who: string; how: 'pay' | 'card' | 'doubles' | 'forced' }
  /** A street's buildings changed (0..4 houses, 5 a hotel). */
  | { k: 'level'; tile: number; owner: string; level: number; was: number; why: 'build' | 'sell' | 'auction' | 'bankrupt' }
  | { k: 'mortgaged'; tile: number; owner: string; on: boolean }
  /** A whole colour group in one hand. */
  | { k: 'monopoly'; who: string; group: GroupId }
  /** Owes more than they hold: they must raise it, or go bankrupt. */
  | { k: 'debt'; who: string; to: Party; amount: number }
  | { k: 'bankrupt'; who: string; to: Party }
  | { k: 'tradeSent'; id: number; from: string; to: string }
  | { k: 'tradeDone'; id: number; from: string; to: string; give: TradeSide; get: TradeSide }
  | { k: 'tradeNo'; id: number; from: string; to: string; how: 'rejected' | 'cancelled' | 'expired' }
  | { k: 'timeUp' }
  | { k: 'over'; winner: string }

export interface Line {
  n: number
  e: MonoEvent
}

/** One side of a trade: never buildings, loans or rent-free deals. */
export interface TradeSide {
  cash: number
  tiles: number[]
  /** Get-out-of-jail cards. */
  cards: number
}

export interface TradeView {
  id: number
  from: string
  to: string
  /** `from` hands over `give` and receives `get`. */
  give: TradeSide
  get: TradeSide
  until: number
}

export type MonopolyAction =
  | { type: 'pick'; token: TokenId }
  | { type: 'orderRoll' }
  | { type: 'roll' }
  | { type: 'bail'; how: 'pay' | 'card' }
  | { type: 'buy' }
  | { type: 'decline' }
  | { type: 'bid'; amount: number }
  | { type: 'bidPass' }
  | { type: 'end' }
  | { type: 'askRent' }
  | { type: 'build'; tile: number }
  | { type: 'sell'; tile: number }
  | { type: 'mortgage'; tile: number }
  | { type: 'unmortgage'; tile: number }
  | { type: 'offer'; to: string; give: TradeSide; get: TradeSide }
  | { type: 'accept'; id: number }
  | { type: 'reject'; id: number }
  | { type: 'cancelOffer'; id: number }
  /** Debts only, and only when even selling everything does not cover it. */
  | { type: 'bankrupt' }
  /** Out of the game at any moment: everything goes back to the bank. */
  | { type: 'resign' }

/** What this phone may do this instant: the keys draw from this. */
export interface Can {
  pick: boolean
  orderRoll: boolean
  roll: boolean
  /** Host epoch ms: the roll is held so an owner can ask for the rent. 0: not held. */
  rollHeldUntil: number
  bailPay: boolean
  bailCard: boolean
  buy: boolean
  decline: boolean
  end: boolean
  bid: boolean
  askRent: boolean
  bankrupt: boolean
  offer: boolean
  /** Spaces this player may act on now. */
  build: number[]
  sell: number[]
  mortgage: number[]
  unmortgage: number[]
  /** Tiles another player could hand this phone or this phone could hand over in a trade: no buildings in the group. */
  tradable: number[]
}

export interface PlayerView {
  id: string
  name: string
  bot: boolean
  connected: boolean
  you: boolean
  token: TokenId | null
  cash: number
  tile: number
  /** In jail: tries made so far (0..2); null when free. */
  jail: number | null
  jailCards: number
  out: boolean
  /** Cash + deeds at price (mortgaged at the mortgage) + buildings at cost. */
  worth: number
}

export interface OwnedTile {
  tile: number
  owner: string
  /** 0..4 houses, 5 a hotel. */
  level: number
  mortgaged: boolean
}

export interface AuctionView {
  lot: Lot
  min: number
  high: { who: string; amount: number } | null
  until: number
  passed: string[]
  /** Who may bid (a building's auction: those who could build it). */
  bidders: string[]
}

export interface RentView {
  tile: number
  owner: string
  payer: string
  amount: number
  /** Host epoch ms until another player's roll may close it. */
  holdUntil: number
}

export interface DebtView {
  who: string
  to: Party
  amount: number
  until: number
  /** All they could raise by selling and mortgaging everything, cash included. */
  raisable: number
}

export interface PlayerStats {
  rentPaid: number
  rentEarned: number
  jailed: number
  doubles: number
  bought: number
  built: number
  trades: number
  /** Their worth at the end of each round. */
  worthByRound: number[]
}

export type Phase = 'pick' | 'order' | 'play' | 'over'
export type Step = 'roll' | 'decide' | 'auction' | 'after'

export interface MonopolyView {
  game: 'monopoly'
  options: MonopolyOptions
  phase: Phase
  step: Step
  round: number
  /** Whose turn; null before the order is set. */
  turn: string | null
  /** The clock of what the table waits on (host epoch ms). */
  until: number
  /** Host epoch ms when the last moves' theatre will have played on every phone. */
  busyUntil: number
  dice: Dice | null
  /** Players, in the order of play once it is set. */
  players: PlayerView[]
  tiles: OwnedTile[]
  houses: number
  hotels: number
  pot: number
  /** The deed the turn's player is deciding on. */
  offer: number | null
  auction: AuctionView | null
  /** Rents found owing and not asked for yet, oldest first: each is lost when a player other than its payer rolls. */
  rents: RentView[]
  debts: DebtView[]
  /** Offers this phone sent or was sent: nobody else sees them. */
  trades: TradeView[]
  orderRolls: Record<string, Dice | null>
  /** The time limit's end (host epoch ms): the round always has one. */
  endsAt: number
  log: Line[]
  can: Can
  winner: string | null
  /** Over only. */
  stats: Record<string, PlayerStats> | null
  /** Finish order, first out first. */
  outOrder: string[]
}

/** Every game's room wrapper: the kit's RoomView. */
export type GameView = MonopolyView

export interface RoomPlayer {
  id: string
  name: string
  connected: boolean
}

export interface RoomView {
  code: string
  game: OnlineGameId
  you: string
  hostId: string
  players: RoomPlayer[]
  stage: 'lobby' | 'playing'
  view: GameView | null
  yourTurn: string | null
  now: number
}
