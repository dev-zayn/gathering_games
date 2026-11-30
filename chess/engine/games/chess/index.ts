// كش ملك: chess by the rules, run by the host's phone. Two phones in a room,
// one phone against the computer, or one phone passed between two.

import { botMove, parseFen, repetitionKey, START_FEN } from '../../../shared/chess'
import type { Side } from '../../../shared/chess/types'
import { randomInt } from '../../../shared/random'
import { BOT_LEVELS, CLOCK_IDS, type ChessOptions, type ClockId } from '../../../shared/protocol'
import { actionOf, refuse, type Ctx, type Engine } from '../../engine'
import { flagAt, flagFall, newClock } from './clock'
import { answer, claim, moveBy, offer, playMove, undo } from './moves'
import { AWAY_CLAIM_MS, BOT_ID, end, fenOf, isHuman, LOCAL_ID, other, say, turnOf, type ChessState } from './rules'
import { actorSide, viewOf } from './view'

const clone = (s: ChessState): ChessState => structuredClone(s)

const isSide = (v: unknown): v is Side => v === 'w' || v === 'b'

function readOptions(raw: unknown): ChessOptions | { error: string } {
  const o = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>
  const clock = CLOCK_IDS.includes(o.clock as ClockId) ? (o.clock as ClockId) : 'none'
  const white = o.white === 'host' || o.white === 'guest' ? o.white : 'random'
  const b = (typeof o.bot === 'object' && o.bot !== null ? o.bot : null) as Record<string, unknown> | null
  const bot = b
    ? {
        level: BOT_LEVELS.find((l) => l === b.level) ?? 'medium',
        side: isSide(b.side) ? b.side : ('random' as const),
      }
    : null
  const local = o.local === true && !bot
  return { clock, white, bot, local }
}

const coin = (): Side => (randomInt(2) === 0 ? 'w' : 'b')

function start(ctx: Ctx, options: ChessOptions): ChessState {
  const me = ctx.ids[0] ?? ctx.hostId
  let white = me
  let black = LOCAL_ID
  if (options.bot) {
    const side = options.bot.side === 'random' ? coin() : options.bot.side
    white = side === 'w' ? me : BOT_ID
    black = side === 'w' ? BOT_ID : me
  } else if (!options.local) {
    const host = ctx.hostId
    const guest = ctx.ids.find((id) => id !== host) ?? ''
    const hostSide = options.white === 'host' ? 'w' : options.white === 'guest' ? 'b' : coin()
    white = hostSide === 'w' ? host : guest
    black = hostSide === 'w' ? guest : host
  }
  const s: ChessState = {
    options,
    white,
    black,
    names: { ...ctx.names },
    bot: options.bot?.level ?? null,
    fens: [START_FEN],
    keys: [repetitionKey(parseFen(START_FEN))],
    moves: [],
    phase: 'play',
    result: null,
    clock: null,
    offer: null,
    away: {},
    awayRung: [],
    botAt: 0,
    log: [],
    n: 0,
    busyUntil: 0,
  }
  s.clock = newClock(s)
  say(s, { k: 'start', white, black }, ctx.now)
  if (white === BOT_ID && s.bot) s.botAt = s.busyUntil + 600
  return s
}

/** The computer's move, when it is its turn and the screens have shown what came before. */
function botTurn(s: ChessState, now: number): void {
  if (s.phase !== 'play' || !s.bot || now < s.botAt) return
  const side = turnOf(s)
  if ((side === 'w' ? s.white : s.black) !== BOT_ID) return
  const m = botMove(parseFen(fenOf(s)), { level: s.bot, rand: () => randomInt(1_000_000) / 1_000_000, history: s.keys })
  if (m) playMove(s, m, now)
}

/** Who is gone from the room: a claim ripens a minute after they went. */
function trackAway(s: ChessState, ctx: Ctx): void {
  for (const id of [s.white, s.black]) {
    if (!isHuman(id) || s.options.local) continue
    if (ctx.connected.has(id)) {
      if (s.away[id] !== undefined) {
        s.away = Object.fromEntries(Object.entries(s.away).filter(([x]) => x !== id))
        s.awayRung = s.awayRung.filter((x) => x !== id)
      }
    } else s.away[id] ??= ctx.now
  }
}

export const chess: Engine<ChessState, ChessOptions> = {
  id: 'chess',
  options: readOptions,
  start,

  act(state, ctx, playerId, raw) {
    const s = clone(state)
    const a = actionOf(raw)
    const side = actorSide(s, playerId)
    if (!side) return refuse('إنت تتفرّج')
    if (a.type === 'undo') return undo(s, ctx.now)
    if (s.phase !== 'play') return refuse('خلصت اللعبة')
    switch (a.type) {
      case 'move':
        return moveBy(s, side, a.uci, ctx.now)
      case 'resign':
        // Two on one phone, the side to move gives up; otherwise the player's own side.
        end(s, other(side), 'resign', ctx.now)
        return s
      case 'offer':
        return s.moves.length < 2 ? refuse('العب نقلتك الأولى قبل') : offer(s, side, ctx.now)
      case 'accept':
        return answer(s, side, true, ctx.now)
      case 'decline':
        return answer(s, side, false, ctx.now)
      case 'claim':
        return claim(s, side, ctx.now)
      default:
        return refuse('شنو هاي؟')
    }
  },

  settle(state, ctx) {
    if (state.phase !== 'play') return state
    const s = clone(state)
    trackAway(s, ctx)
    return s
  },

  wakeAt(s) {
    if (s.phase !== 'play') return null
    const times: number[] = []
    const flag = flagAt(s)
    if (flag !== null) times.push(flag)
    if (s.bot && (turnOf(s) === 'w' ? s.white : s.black) === BOT_ID) times.push(s.botAt)
    for (const [id, since] of Object.entries(s.away)) if (!s.awayRung.includes(id)) times.push(since + AWAY_CLAIM_MS)
    return times.length ? Math.min(...times) : null
  },

  wake(state, ctx) {
    const s = clone(state)
    const flag = flagAt(s)
    if (flag !== null && ctx.now >= flag) flagFall(s, ctx.now)
    botTurn(s, ctx.now)
    for (const [id, since] of Object.entries(s.away)) if (ctx.now >= since + AWAY_CLAIM_MS && !s.awayRung.includes(id)) s.awayRung.push(id)
    return s
  },

  view: viewOf,

  revive: (saved) => {
    const s = saved as ChessState
    s.awayRung = Array.isArray(s.awayRung) ? s.awayRung : []
    return s
  },

  scores(s) {
    const humans = [s.white, s.black].filter((id) => isHuman(id))
    return humans.map((id) => {
      const side: Side = id === s.white ? 'w' : 'b'
      const r = s.result
      const score = !r ? 0 : r.winner === null ? 1 : r.winner === side ? 2 : 0
      return { player: id, score }
    })
  },
}
