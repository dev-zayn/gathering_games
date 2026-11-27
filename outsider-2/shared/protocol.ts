// What the host's phone and the others say about the game: the options, the
// moves, the events (every change of the table, in order) and each phone's
// view. A view is under the relay's 16 KiB frame: keep it small. Nothing secret
// is ever in an event: the log goes to every phone. The word reaches a phone in
// `card`, and only an insider's.

import type { OnlineGameId } from './games'

/** `talk`: the questions are asked out loud, the phones call the turns. `type`: asked and answered on the phones. */
export type AskMode = 'talk' | 'type'

export interface SalfaOptions {
  /** Category names switched on: the built-ins' and the group's own. */
  enabled: string[]
  /** The group's own categories, `name → lines` («اريل = قاسم»). */
  custom: Record<string, string[]>
  mode: AskMode
  /** Hands to play; 0: one each, everyone outside the talk once. */
  hands: 0 | 1 | 3 | 5
  /** Times round the circle of questions before the vote. */
  rings: 1 | 2
}

export const DEFAULT_OPTIONS: SalfaOptions = { enabled: [], custom: {}, mode: 'talk', hands: 3, rings: 1 }

export type SkipWhy = 'time' | 'away' | 'host'

export type SalfaEvent =
  /** A new hand dealt: everyone in `ids` gets a card; one of them is outside the talk (nobody is told who). */
  | { k: 'hand'; hand: number; of: number; category: string; ids: string[] }
  | { k: 'seen'; who: string }
  /** Whose question: `i` of `of` this hand. */
  | { k: 'turn'; asker: string; target: string; i: number; of: number }
  /** Out loud: asked and answered. */
  | { k: 'asked'; asker: string; target: string }
  /** Typed: the question, the thread's line `line`. */
  | { k: 'q'; asker: string; target: string; line: number }
  /** Typed: the answer to the thread's line `line`. */
  | { k: 'a'; asker: string; target: string; line: number }
  /** A turn gone by: `who` didn't ask (or answer) in time, left, or the host moved on. */
  | { k: 'skip'; who: string; why: SkipWhy }
  /** The vote opens: `among` empty is everyone; a runoff names the tied. */
  | { k: 'voteOpen'; among: string[]; runoff: boolean }
  | { k: 'voted'; who: string }
  /** The vote closed: who pointed at whom, revealed together. */
  | { k: 'tally'; votes: [string, string][]; runoff: boolean }
  /** The most votes are shared: a runoff between these. */
  | { k: 'tie'; among: string[] }
  /** The table's pick (null: no agreement), and whether it was the one outside the talk. */
  | { k: 'accused'; who: string | null; caught: boolean }
  /** The one outside the talk, shown to all. */
  | { k: 'unmask'; who: string }
  /** The last chance: the one outside the talk picks the word from `choices`. */
  | { k: 'guessOpen'; who: string }
  /** The guess (null: none in time), whether it was right, and the word, now everyone's. */
  | { k: 'guessed'; who: string; pick: string | null; right: boolean; word: string; meaning: string }
  /** The hand's points. */
  | { k: 'points'; gains: Record<string, number> }
  /** The hand had to stop: the one outside the talk left. */
  | { k: 'void'; who: string }
  | { k: 'over' }

export interface Line {
  n: number
  e: SalfaEvent
}

export type SalfaAction =
  | { type: 'seen' }
  /** Out loud: the asker (or the host) says the question was asked and answered. */
  | { type: 'asked' }
  | { type: 'question'; text: string }
  | { type: 'answer'; text: string }
  /** The host: past a stalled turn. */
  | { type: 'skip' }
  /** The host: to the vote now, after the first time round. */
  | { type: 'callVote' }
  | { type: 'vote'; target: string }
  | { type: 'guess'; word: string }
  /** The host: on to the next hand without waiting for the clock. */
  | { type: 'next' }

/** What this phone may do this instant: the keys draw from this. */
export interface Can {
  see: boolean
  asked: boolean
  question: boolean
  answer: boolean
  skip: boolean
  callVote: boolean
  vote: boolean
  /** Who this phone may vote for. */
  voteFor: string[]
  guess: boolean
  next: boolean
}

export interface Talk {
  asker: string
  target: string
  q: string
  /** null while it waits for its answer, or when none came. */
  a: string | null
}

export type Phase = 'deal' | 'ask' | 'vote' | 'guess' | 'result' | 'over'

export interface PlayerView {
  id: string
  name: string
  /** Which face sits on this seat (0..11), kept for the whole game. */
  look: number
  connected: boolean
  you: boolean
  /** Dealt into this hand. */
  dealt: boolean
  seen: boolean
  voted: boolean
  score: number
}

export interface PlayerStats {
  /** Hands outside the talk, and of those: not caught, the word guessed. */
  outside: number
  escaped: number
  guessed: number
  /** Votes for the one outside the talk. */
  sharp: number
  /** Votes taken as an insider. */
  framed: number
}

/** This phone's card: the word, or that it is outside the talk; null when not dealt in. */
export type Card = { outside: true } | { outside: false; word: string; meaning: string }

export interface SalfaView {
  game: 'salfa'
  options: Pick<SalfaOptions, 'mode' | 'rings'>
  phase: Phase
  hand: number
  /** Hands in the game. */
  hands: number
  category: string
  card: Card | null
  /** Seated in the order of play this hand (the circle of questions goes round it). */
  players: PlayerView[]
  turn: { asker: string; target: string; i: number; of: number; step: 'talk' | 'q' | 'a' } | null
  thread: Talk[]
  /** The vote under way: who may be picked (a runoff), and whether it is one. */
  among: string[]
  runoff: boolean
  /** Revealed once the vote closes. */
  votes: [string, string][] | null
  accused: string | null
  caught: boolean | null
  /** The one outside the talk, once unmasked. */
  outsider: string | null
  /** The last guess's eight words, from the guess on. */
  choices: string[]
  guess: { pick: string | null; right: boolean } | null
  /** The word and what it means, once guessed: everyone's then. */
  word: string | null
  meaning: string | null
  gains: Record<string, number> | null
  /** The clock of what the table waits on (host epoch ms); 0: none. */
  until: number
  /** Host epoch ms when the theatre so far will have played on every phone. */
  busyUntil: number
  log: Line[]
  can: Can
  /** Over only. */
  stats: Record<string, PlayerStats> | null
}

/** Every game's room wrapper: the kit's RoomView. */
export type GameView = SalfaView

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
