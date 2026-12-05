// لودو, run by the host's phone: two to four colours, phones in a room with the
// computer in the free seats, or one phone (alone against the computer, or passed round).

import { botMove, COLOURS, coloursFor, DEFAULT_RULES, PAWNS, type HouseRules } from '../../../shared/ludo'

export { coloursFor }
import { BOT_LEVELS, CLOCKS, type LudoOptions } from '../../../shared/protocol'
import { randomInt } from '../../../shared/random'
import { actionOf, refuse, type Ctx, type Engine, type Result } from '../../engine'
import { choicesOf, leave, move, nextTurn, roll, standings } from './moves'
import { AWAY_PLAY_MS, BOT_PREFIX, LOCAL_PREFIX, arm, boardOf, isBot, isPerson, onePhone, say, type LudoState, type SeatState } from './rules'
import { seatsOf, viewOf } from './view'

const clone = (s: LudoState): LudoState => structuredClone(s)

const flag = (v: unknown, fallback: boolean): boolean => (typeof v === 'boolean' ? v : fallback)
const count = (v: unknown, most: number): number => (typeof v === 'number' && Number.isInteger(v) ? Math.min(most, Math.max(0, v)) : 0)

function options(raw: unknown): Result<LudoOptions> {
  const o = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>
  const r = (typeof o.rules === 'object' && o.rules !== null ? o.rules : {}) as Record<string, unknown>
  const rules: HouseRules = {
    captureBonus: flag(r.captureBonus, DEFAULT_RULES.captureBonus),
    homeBonus: flag(r.homeBonus, DEFAULT_RULES.homeBonus),
    blocks: flag(r.blocks, DEFAULT_RULES.blocks),
    playOn: flag(r.playOn, DEFAULT_RULES.playOn),
  }
  const clock = CLOCKS.find((c) => c === o.clock) ?? 30
  const level = BOT_LEVELS.find((l) => l === o.level) ?? 'medium'
  const colour = COLOURS.find((c) => c === o.colour) ?? null
  return { rules, clock, bots: count(o.bots, 3), level, local: colour === null ? 0 : count(o.local, 3), colour }
}

function start(ctx: Ctx, o: LudoOptions): LudoState {
  const host = ctx.ids.includes(ctx.hostId) ? ctx.hostId : (ctx.ids[0] ?? ctx.hostId)
  const people = [host, ...ctx.ids.filter((id) => id !== host)]
  const ids = [
    ...people,
    ...Array.from({ length: o.local }, (_, i) => `${LOCAL_PREFIX}${String(i + 1)}`),
    ...Array.from({ length: o.bots }, (_, i) => `${BOT_PREFIX}${String(i + 1)}`),
  ].slice(0, 4)
  const colours = coloursFor(ids.length, o.colour ?? 0)
  const seats: SeatState[] = ids.map((id, i) => ({
    id,
    colour: colours[i] ?? 0,
    bot: isBot(id) ? o.level : null,
    local: id.startsWith(LOCAL_PREFIX),
  }))
  const n = seats.length
  const s: LudoState = {
    options: o,
    seats,
    names: { ...ctx.names },
    pawns: seats.map(() => Array<number>(PAWNS).fill(-1)),
    phase: 'play',
    turn: randomInt(n),
    step: 'roll',
    die: null,
    dice: seats.map(() => null),
    sixes: 0,
    places: [],
    out: seats.map(() => false),
    turns: seats.map(() => 0),
    captures: seats.map(() => 0),
    deadline: null,
    botAt: 0,
    away: {},
    log: [],
    n: 0,
    busyUntil: 0,
  }
  say(s, { k: 'start', n }, ctx.now)
  // The first turn is the last seat's turn passed on: whoever the draw picked.
  s.turn = (s.turn + n - 1) % n
  nextTurn(s, ctx.now)
  return s
}

function act(state: LudoState, ctx: Ctx, playerId: string, raw: unknown): Result<LudoState> {
  const a = actionOf(raw)
  const mine = seatsOf(state, playerId)
  if (mine.length === 0) return refuse('لست في هذه اللعبة')
  const s = clone(state)
  if (a.type === 'resign') {
    const own = s.seats.findIndex((seat) => seat.id === playerId)
    if (own < 0 || onePhone(s)) return refuse('لا يمكن الخروج هنا')
    return leave(s, own, ctx.now)
  }
  if (!mine.includes(s.turn)) return refuse('ليس دورك')
  switch (a.type) {
    case 'roll':
      return roll(s, ctx.now)
    case 'move':
      return typeof a.pawn === 'number' ? move(s, a.pawn, ctx.now) : refuse('اختر حجرًا')
    default:
      return refuse('لا يوجد شيء كهذا')
  }
}

/** Keeps who is away up to date: a phone gone has its steps played for it. */
function settle(state: LudoState, ctx: Ctx): LudoState {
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

/** When the step on turn is played without its phone: the computer's own, a clock run out, a phone gone. */
function dueAt(s: LudoState): number | null {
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

function wake(state: LudoState, ctx: Ctx): LudoState {
  const due = dueAt(state)
  if (due === null || ctx.now < due) return state
  const s = clone(state)
  const seat = s.seats[s.turn]
  if (s.step === 'roll') {
    const next = roll(s, ctx.now)
    return 'error' in next ? state : next
  }
  const choices = choicesOf(s)
  const pick = choices.length ? botMove(boardOf(s), s.turn, choices, seat?.bot ?? 'medium', s.options.rules, randomInt) : null
  const next = pick ? move(s, pick.pawn, ctx.now) : refuse('')
  if (!('error' in next)) return next
  // Never expected: no move to make. The turn passes rather than stalls.
  nextTurn(s, ctx.now)
  arm(s)
  return s
}

/** The round's results for گعدة: places (the standings so far, if the host ends it early), people only. */
function scores(s: LudoState) {
  const places = s.phase === 'over' ? s.places : standings(s)
  return places
    .map((seat, i) => {
      const id = s.seats[seat]?.id ?? ''
      return { player: id, score: (s.pawns[seat] ?? []).filter((p) => p >= 56).length, rank: i + 1 }
    })
    .filter((r) => isPerson(r.player))
}

export const ludo: Engine<LudoState, LudoOptions> = {
  id: 'ludo',
  options,
  start,
  act,
  settle,
  wakeAt: dueAt,
  wake,
  view: (s, ctx, id) => {
    const view = viewOf(s, ctx, id)
    const own = view.you !== null && view.turn === view.you
    const yourTurn = own && view.can.roll && !onePhone(s) ? 'دورك! ارمِ النرد' : null
    return { view, yourTurn }
  },
  revive: (saved) => saved as LudoState,
  scores,
}
