import type { Line, Phase, PlayerStats, SalfaEvent, SalfaOptions, Talk } from '../../../shared/protocol'
import { eventMs } from '../../../shared/timing'
import type { Secret } from '../../../shared/words'

// برا السالفة as plain data, run on the host's phone. Every move clones the
// state and changes the clone; this file holds the state and its smallest
// steps. Every change of the table goes through `say`, in the order it
// happens, because the phones replay the log and demand the truth at the end.

/** A look at the card before the questions start anyway. */
export const SEE_MS = 45_000
/** Out loud: one question and its answer. */
export const TALK_MS = 45_000
/** Typed: writing a question, writing its answer. */
export const Q_MS = 60_000
export const A_MS = 45_000
export const VOTE_MS = 60_000
export const RUNOFF_MS = 35_000
export const GUESS_MS = 30_000
/** The hand's points on screen before the next deal. */
export const RESULT_MS = 14_000
/** A phone gone this long misses the turn it holds up. */
export const AWAY_MS = 6_000
/** The one outside the talk gone this long: the hand can't go on. */
export const VOID_MS = 30_000
export const LOG_SIZE = 60
export const VIEW_LOG = 30
/** Choices in the last guess. */
export const CHOICES = 8

export interface State {
  options: SalfaOptions
  /** Everyone dealt in so far, in the order they first were. */
  seats: string[]
  /** Each seat's face for the whole game. */
  looks: Record<string, number>
  scores: Record<string, number>
  stats: Record<string, PlayerStats>
  hand: number
  /** Hands in the game. */
  hands: number
  /** Who goes outside the talk next, first first; refilled, shuffled, when it runs dry. */
  queue: string[]
  /** Words dealt so far, per category: no word twice in a game while the category has more. */
  used: Record<string, string[]>
  // ── The hand ──
  /** Dealt into this hand, in the order of play (the circle of questions goes round it). */
  ids: string[]
  phase: Phase
  category: string
  secret: Secret
  outsider: string
  choices: string[]
  seen: string[]
  /** The hand's questions, [asker, target], ring after ring. */
  turns: [string, string][]
  t: number
  step: 'talk' | 'q' | 'a'
  thread: Talk[]
  /** The open vote: voter → who they picked. */
  votes: Record<string, string>
  /** The open vote's candidates: empty is everyone. */
  among: string[]
  runoff: boolean
  /** The last vote closed this hand. */
  tally: [string, string][] | null
  accused: string | null
  caught: boolean | null
  unmasked: boolean
  guess: { pick: string | null; right: boolean } | null
  gains: Record<string, number> | null
  // ── The clock and the log ──
  /** What the table waits on until (host epoch ms); 0: nothing. */
  until: number
  /** What `until` was armed for: a new wait gets a fresh clock. */
  clockKey: string
  busyUntil: number
  /** The host's clock for the move in hand: set on the clone by every entry point. */
  now: number
  n: number
  log: Line[]
  /** Dealt players whose phone is gone, since when. */
  away: Record<string, number>
}

export const blankStats = (): PlayerStats => ({ outside: 0, escaped: 0, guessed: 0, sharp: 0, framed: 0 })

export function blank(options: SalfaOptions, now: number): State {
  return {
    options,
    seats: [],
    looks: {},
    scores: {},
    stats: {},
    hand: 0,
    hands: 0,
    queue: [],
    used: {},
    ids: [],
    phase: 'deal',
    category: '',
    secret: { word: '', meaning: '' },
    outsider: '',
    choices: [],
    seen: [],
    turns: [],
    t: 0,
    step: 'talk',
    thread: [],
    votes: {},
    among: [],
    runoff: false,
    tally: null,
    accused: null,
    caught: null,
    unmasked: false,
    guess: null,
    gains: null,
    until: 0,
    clockKey: '',
    busyUntil: now,
    now,
    n: 0,
    log: [],
    away: {},
  }
}

/** Says an event: the log, and the theatre's time added to the table's. */
export function say(s: State, e: SalfaEvent): void {
  s.n += 1
  s.log.push({ n: s.n, e })
  if (s.log.length > LOG_SIZE) s.log.splice(0, s.log.length - LOG_SIZE)
  s.busyUntil = Math.max(s.now, s.busyUntil) + eventMs(e)
}

/** Arms the clock for a wait, once: it runs from when the theatre so far has played. */
export function arm(s: State, key: string, ms: number): void {
  if (s.clockKey === key) return
  s.clockKey = key
  s.until = Math.max(s.now, s.busyUntil) + ms
}

export function disarm(s: State): void {
  s.clockKey = ''
  s.until = 0
}

export const dealt = (s: State, id: string): boolean => s.ids.includes(id)

/** Dealt and here. */
export const present = (s: State, id: string): boolean => dealt(s, id) && s.away[id] === undefined

/** Away long enough to miss what they hold up. */
export const gone = (s: State, id: string, ms = AWAY_MS): boolean => {
  const since = s.away[id]
  return since !== undefined && s.now - since >= ms
}

export const turnNow = (s: State): [string, string] | null => (s.phase === 'ask' ? (s.turns[s.t] ?? null) : null)

/** Who the turn in hand waits on. */
export function waitingOn(s: State): string | null {
  const turn = turnNow(s)
  if (!turn) return null
  return s.step === 'a' ? turn[1] : turn[0]
}

/** A ring's length: one question each. */
export const ringSize = (s: State): number => s.ids.length
