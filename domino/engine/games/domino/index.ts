// الدومينو, run by the host's phone: two to four hands, phones in a room with the
// computer in the free seats, or one phone (alone against the computer, or passed round).

import { botPlay, type HouseRules, type Kind, type Play, type Target } from '../../../shared/domino'
import { BOT_LEVELS, CLOCKS, type DominoOptions } from '../../../shared/protocol'
import { randomInt } from '../../../shared/random'
import { actionOf, refuse, type Ctx, type Engine, type Result } from '../../engine'
import { choicesOf, deal, play, ready, standings } from './moves'
import { AWAY_PLAY_MS, BOT_PREFIX, LOCAL_PREFIX, isBot, isPerson, onePhone, partnerOf, say, teamsOn, type DominoState, type SeatState } from './rules'
import { seatsOf, viewOf } from './view'

const clone = (s: DominoState): DominoState => structuredClone(s)

const KINDS: readonly Kind[] = ['draw', 'block']
const TARGETS: readonly Target[] = [0, 50, 100, 150]

const count = (v: unknown, most: number): number => (typeof v === 'number' && Number.isInteger(v) ? Math.min(most, Math.max(0, v)) : 0)

function options(raw: unknown): Result<DominoOptions> {
  const o = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>
  const r = (typeof o.rules === 'object' && o.rules !== null ? o.rules : {}) as Record<string, unknown>
  const rules: HouseRules = {
    kind: KINDS.find((k) => k === r.kind) ?? 'draw',
    target: TARGETS.find((t) => t === r.target) ?? 100,
    teams: r.teams === true,
  }
  const clock = CLOCKS.find((c) => c === o.clock) ?? 45
  const level = BOT_LEVELS.find((l) => l === o.level) ?? 'medium'
  const solo = o.onePhone === true
  return { rules, clock, bots: count(o.bots, 3), level, local: solo ? count(o.local, 3) : 0, onePhone: solo }
}

function start(ctx: Ctx, o: DominoOptions): DominoState {
  const host = ctx.ids.includes(ctx.hostId) ? ctx.hostId : (ctx.ids[0] ?? ctx.hostId)
  const people = [host, ...ctx.ids.filter((id) => id !== host)]
  const ids = [
    ...people,
    ...Array.from({ length: o.local }, (_, i) => `${LOCAL_PREFIX}${String(i + 1)}`),
    ...Array.from({ length: o.bots }, (_, i) => `${BOT_PREFIX}${String(i + 1)}`),
  ].slice(0, 4)
  const seats: SeatState[] = ids.map((id) => ({ id, bot: isBot(id) ? o.level : null, local: id.startsWith(LOCAL_PREFIX) }))
  const n = seats.length
  const s: DominoState = {
    options: o,
    seats,
    names: { ...ctx.names },
    phase: 'play',
    round: 0,
    hands: seats.map(() => []),
    boneyard: [],
    chain: { first: null, left: [], right: [] },
    turn: 0,
    lead: null,
    passes: 0,
    knocks: seats.map(() => false),
    lacks: seats.map(() => 0),
    scores: seats.map(() => 0),
    wins: seats.map(() => 0),
    result: null,
    history: [],
    ready: [],
    nextAt: null,
    places: [],
    deadline: null,
    botAt: 0,
    away: {},
    log: [],
    n: 0,
    busyUntil: 0,
  }
  say(s, { k: 'start', n, teams: o.rules.teams && n === 4, target: o.rules.target }, ctx.now)
  deal(s, ctx.now)
  return s
}

/** A play as it arrives: a tile of two whole numbers and an end. */
function playOf(raw: Record<string, unknown>): Play | null {
  const t = raw.tile
  if (!Array.isArray(t) || t.length !== 2) return null
  const [a, b] = t as unknown[]
  if (typeof a !== 'number' || typeof b !== 'number') return null
  return { tile: [a, b], end: raw.end === 'left' ? 'left' : 'right' }
}

function act(state: DominoState, ctx: Ctx, playerId: string, raw: unknown): Result<DominoState> {
  const a = actionOf(raw)
  const mine = seatsOf(state, playerId)
  if (mine.length === 0) return refuse('لست في هذه اللعبة')
  const s = clone(state)
  if (a.type === 'next') return ready(s, mine[0] ?? 0, ctx.now)
  if (a.type !== 'play') return refuse('لا يوجد شيء كهذا')
  if (s.phase !== 'play') return refuse('الجولة انتهت')
  if (!mine.includes(s.turn)) return refuse('ليس دورك')
  const p = playOf(a)
  return p ? play(s, p, ctx.now) : refuse('اختر حجرًا')
}

/** Keeps who is away up to date: a phone gone has its turns played for it. */
function settle(state: DominoState, ctx: Ctx): DominoState {
  if (state.phase === 'over' || onePhone(state)) return state
  let s = state
  for (const seat of state.seats) {
    if (!isPerson(seat.id)) continue
    const here = ctx.connected.has(seat.id)
    const since = s.away[seat.id]
    if (here && since !== undefined) {
      s = s === state ? clone(state) : s
      s.away = Object.fromEntries(Object.entries(s.away).filter(([k]) => k !== seat.id))
    } else if (!here && since === undefined) {
      s = s === state ? clone(state) : s
      s.away = { ...s.away, [seat.id]: ctx.now }
    }
  }
  return s
}

/** When the game moves on without a phone: the next round's deal, the computer's tile, a clock run out, a phone gone. */
function dueAt(s: DominoState): number | null {
  if (s.phase === 'round') return s.nextAt
  if (s.phase !== 'play') return null
  const seat = s.seats[s.turn]
  if (!seat) return null
  if (isBot(seat.id)) return s.botAt
  if (!isPerson(seat.id)) return null
  const times: number[] = []
  if (s.deadline !== null) times.push(s.deadline)
  const since = s.away[seat.id]
  if (since !== undefined) times.push(Math.max(since + AWAY_PLAY_MS, s.botAt))
  return times.length ? Math.min(...times) : null
}

function wake(state: DominoState, ctx: Ctx): DominoState {
  const due = dueAt(state)
  if (due === null || ctx.now < due) return state
  const s = clone(state)
  if (s.phase === 'round') {
    deal(s, ctx.now)
    return s
  }
  const seat = s.seats[s.turn]
  const choices = choicesOf(s)
  if (!seat || choices.length === 0) return state
  const pick = botPlay(
    {
      seat: s.turn,
      seats: s.seats.length,
      hand: s.hands[s.turn] ?? [],
      chain: s.chain,
      counts: s.hands.map((h) => h.length),
      boneyard: s.boneyard.length,
      lacks: s.lacks,
      partner: partnerOf(s, s.turn),
    },
    choices,
    seat.bot ?? 'medium',
    randomInt,
  )
  const next = play(s, pick, ctx.now)
  return 'error' in next ? state : next
}

/** The match's results for گعدة: each person's score, ranked (the standings so far, if the host ends it early). */
function scores(s: DominoState) {
  const { ranks } = standings(s)
  return s.seats.flatMap((seat, i) => (isPerson(seat.id) ? [{ player: seat.id, score: s.scores[i] ?? 0, rank: ranks[i] ?? i + 1 }] : []))
}

export const domino: Engine<DominoState, DominoOptions> = {
  id: 'domino',
  options,
  start,
  act,
  settle,
  wakeAt: dueAt,
  wake,
  view: (s, ctx, id) => {
    const view = viewOf(s, ctx, id)
    const own = view.you !== null && view.turn === view.you
    const yourTurn = own && view.can.play.length > 0 && !onePhone(s) ? 'دورك! العب حجرًا' : null
    return { view, yourTurn }
  },
  revive: (saved) => saved as DominoState,
  scores,
}

export { teamsOn }
