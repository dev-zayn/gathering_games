// معركة الأساطيل: two hidden fleets, run by the host's phone. Two phones in a
// room, or one phone against the computer.

import { afloatOf, botAttack, botLayout, emptyKnowledge } from '../../../shared/fleet'
import { CELLS } from '../../../shared/fleet/types'
import { BOT_LEVELS, type BotLevel, type FleetOptions, type SideIx } from '../../../shared/protocol'
import { randomInt } from '../../../shared/random'
import { actionOf, refuse, type Ctx, type Engine, type Result } from '../../engine'
import { attack, claim, ready, resign } from './moves'
import { AWAY_CLAIM_MS, BOT_ID, isHuman, say, type FleetState } from './rules'
import { viewOf } from './view'

const clone = (s: FleetState): FleetState => structuredClone(s)

function options(raw: unknown): Result<FleetOptions> {
  const o = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>
  const mode = o.mode === 'advanced' ? 'advanced' : 'classic'
  const first = o.first === 'host' || o.first === 'guest' ? o.first : 'random'
  const b = (typeof o.bot === 'object' && o.bot !== null ? o.bot : null) as Record<string, unknown> | null
  const bot = b ? { level: BOT_LEVELS.find((l) => l === b.level) ?? 'medium' } : null
  return { mode, first, bot }
}

function start(ctx: Ctx, o: FleetOptions): FleetState {
  const host = ctx.ids.includes(ctx.hostId) ? ctx.hostId : (ctx.ids[0] ?? ctx.hostId)
  const guest = o.bot ? BOT_ID : (ctx.ids.find((id) => id !== host) ?? '')
  const uses = () => ({ salvo: 2, raid: 2, blast: 4 })
  const s: FleetState = {
    options: o,
    ids: [host, guest],
    names: { ...ctx.names },
    bot: o.bot?.level ?? null,
    layouts: [null, null],
    ready: [false, false],
    struck: [Array<boolean>(CELLS).fill(false), Array<boolean>(CELLS).fill(false)],
    know: [emptyKnowledge(), emptyKnowledge()],
    uses: [uses(), uses()],
    attacks: [0, 0],
    phase: 'setup',
    turn: 0,
    left: 0,
    specialUsed: false,
    result: null,
    away: {},
    awayRung: [],
    botAt: 0,
    log: [],
    n: 0,
    busyUntil: 0,
  }
  say(s, { k: 'start' }, ctx.now)
  // The computer lays out its fleet at once.
  if (o.bot) {
    s.layouts[1] = botLayout(randomInt)
    s.ready[1] = true
    say(s, { k: 'ready', side: 1 }, ctx.now)
  }
  return s
}

function act(state: FleetState, ctx: Ctx, playerId: string, raw: unknown): Result<FleetState> {
  const side: SideIx | null = playerId === state.ids[0] ? 0 : playerId === state.ids[1] ? 1 : null
  if (side === null) return refuse('لست في هذه المعركة')
  const a = actionOf(raw)
  const s = clone(state)
  switch (a.type) {
    case 'ready':
      return ready(s, side, a.layout, ctx.now)
    case 'attack':
      return attack(s, side, a.attack, ctx.now)
    case 'resign':
      return resign(s, side, ctx.now)
    case 'claim':
      return claim(s, side, ctx.now)
    default:
      return refuse('لا يوجد شيء كهذا')
  }
}

/** Keeps who is away up to date (a claim ripens after a minute away). */
function settle(state: FleetState, ctx: Ctx): FleetState {
  if (state.phase === 'over') return state
  let s = state
  for (const id of state.ids) {
    if (!isHuman(id)) continue
    const here = ctx.connected.has(id)
    const since = s.away[id]
    if (here && since !== undefined) {
      s = s === state ? clone(state) : s
      s.away = Object.fromEntries(Object.entries(s.away).filter(([k]) => k !== id))
      s.awayRung = s.awayRung.filter((k) => k !== id)
    } else if (!here && since === undefined) {
      s = s === state ? clone(state) : s
      s.away = { ...s.away, [id]: ctx.now }
    }
  }
  return s
}

function botLevel(s: FleetState): BotLevel {
  return s.bot ?? 'medium'
}

/** The next time the table must wake: the computer's attack, or an away claim ripening. */
function wakeAt(s: FleetState): number | null {
  if (s.phase === 'over') return null
  const times: number[] = []
  if (s.phase === 'battle' && s.ids[s.turn] === BOT_ID) times.push(s.botAt)
  for (const [id, since] of Object.entries(s.away)) if (!s.awayRung.includes(id)) times.push(since + AWAY_CLAIM_MS)
  return times.length ? Math.min(...times) : null
}

function wake(state: FleetState, ctx: Ctx): FleetState {
  let s = clone(state)
  // A claim ripened: shown once (the views carry it), then not woken for again.
  for (const [id, since] of Object.entries(s.away)) if (!s.awayRung.includes(id) && ctx.now >= since + AWAY_CLAIM_MS) s.awayRung.push(id)
  if (s.phase === 'battle' && s.ids[s.turn] === BOT_ID && ctx.now >= s.botAt) {
    const side: SideIx = 1
    const mine = s.layouts[1]
    const move = botAttack(s.know[side], {
      level: botLevel(s),
      mode: s.options.mode,
      uses: s.uses[side],
      afloat: mine ? afloatOf(mine, s.struck[side]) : [],
      specialUsed: s.specialUsed,
      rand: randomInt,
    })
    const next = attack(s, side, move, ctx.now)
    // Never expected: the computer's attack refused. Its turn passes rather than stalls.
    if ('error' in next) {
      s.turn = 0
      s.left = s.options.mode === 'advanced' ? 3 : 1
      s.specialUsed = false
      say(s, { k: 'turn', side: 0 }, ctx.now)
    } else s = next
  }
  return s
}

/** The round's results for گعدة: a win 1, a loss 0, people only. A battle not finished scores nothing. */
function scores(s: FleetState) {
  if (s.phase !== 'over' || !s.result) return []
  const winner = s.result.winner
  return s.ids
    .map((id, i) => ({ player: id, score: i === winner ? 1 : 0, rank: i === winner ? 1 : 2 }))
    .filter((r) => isHuman(r.player))
}

export const fleet: Engine<FleetState, FleetOptions> = {
  id: 'fleet',
  options,
  start,
  act,
  settle,
  wakeAt,
  wake,
  view: (s, ctx, id) => {
    const view = viewOf(s, ctx, id)
    const yourTurn = view.can.attack ? 'دورك! أطلق النار' : null
    return { view, yourTurn }
  },
  revive: (saved) => saved as FleetState,
  scores,
}
