import { worth } from './assets'
import { botMove, raiseCash } from './bot'
import { bust } from './bust'
import { walkAndLand } from './land'
import { collect } from './money'
import { closeAuction, declineDeed } from './moves-auction'
import { perform } from './moves'
import { doRoll, forceOrder, forcePick } from './moves-turn'
import { AFTER_MS, AUCTION_BID_MS, AWAY_MS, DECIDE_MS, DEBT_MS, GRACE_MS, ORDER_MS, P, PICK_MS, RENT_HOLD_MS, ROLL_MS, active, busy, closedBy, isBot, say, type State } from './rules'
import { BANK, POT, type MonopolyAction } from '../../../shared/protocol'
import { mortgage, sell } from './moves-build'

// How the table runs on by itself: turns, the end of the game, the clocks and
// the computer players. Each function changes the state it is handed.

function roundEnd(s: State): void {
  for (const id of s.order) P(s, id).stats.worthByRound.push(worth(s, id))
}

export function startTurn(s: State, who: string, round: number): void {
  s.turn = who
  s.round = round
  s.step = 'roll'
  s.again = false
  s.streak = 0
  s.offer = null
  say(s, { k: 'turn', who, round })
}

/** The last one with money, or the richest when the time is up. */
export function finish(s: State, winner: string): void {
  for (const r of s.rents) say(s, { k: 'rentMissed', tile: r.tile, owner: r.owner, payer: r.payer, amount: r.amount })
  for (const t of s.trades) say(s, { k: 'tradeNo', id: t.id, from: t.from, to: t.to, how: 'cancelled' })
  s.rents = []
  s.trades = []
  s.auction = null
  s.queue = []
  s.debts = []
  s.pendingMove = null
  s.offer = null
  s.winner = winner
  s.phase = 'over'
  s.step = 'after'
  s.until = 0
  s.botAt = 0
  roundEnd(s)
  say(s, { k: 'over', winner })
}

/** The turn is over: the next player still in, or the end if the clock has run out. */
export function endTurn(s: State): void {
  s.jailedNow = false
  s.again = false
  s.offer = null
  const playing = active(s)
  if (s.now >= s.endsAt) {
    say(s, { k: 'timeUp' })
    const richest = [...playing].sort((a, b) => worth(s, b) - worth(s, a))[0] ?? s.turn ?? ''
    finish(s, richest)
    return
  }
  const at = s.order.indexOf(s.turn ?? '')
  for (let step = 1; step <= s.order.length; step++) {
    const seat = (at + step) % s.order.length
    const next = s.order[seat]
    if (next === undefined || !playing.includes(next)) continue
    // Past the end of the order: a round has ended.
    const wrapped = seat <= at
    if (wrapped) roundEnd(s)
    startTurn(s, next, s.round + (wrapped ? 1 : 0))
    return
  }
}

/** What a clock is armed for: a new wait gets a fresh clock. */
function keyOf(s: State): string {
  const paused = s.debts.length > 0 || s.auction !== null
  return [s.phase, s.step, s.turn ?? '', paused ? 'paused' : '', String(s.orderEpoch), String(s.rolls)].join('/')
}

function clockFor(s: State): number {
  if (s.phase === 'pick') return PICK_MS
  if (s.phase === 'order') return ORDER_MS
  switch (s.step) {
    case 'roll':
      return ROLL_MS
    case 'decide':
      return DECIDE_MS
    case 'after':
      return AFTER_MS
    case 'auction':
      return AUCTION_BID_MS
  }
}

function armClocks(s: State): void {
  const b = busy(s)
  for (const d of s.debts) d.until = d.until === 0 ? b + DEBT_MS : Math.max(d.until, b + GRACE_MS)
  for (const r of s.rents) if (r.holdUntil === 0) r.holdUntil = b + RENT_HOLD_MS
  if (s.auction) s.auction.until = Math.max(s.auction.until, b + GRACE_MS)
  const key = keyOf(s)
  if (key !== s.clockKey) {
    s.clockKey = key
    s.until = b + clockFor(s)
  } else {
    s.until = Math.max(s.until, b + GRACE_MS)
  }
}

/** A small repeatable number from the table's history, so the state stays pure and the dice stay untouched. */
const thinkMs = (s: State, id: string): number => {
  let h = s.n * 31
  for (const c of id) h = (h * 33 + c.charCodeAt(0)) % 8191
  return 700 + (h % 801)
}

const QUICK_MOVES: ReadonlySet<MonopolyAction['type']> = new Set<MonopolyAction['type']>(['build', 'sell', 'mortgage', 'unmortgage'])
const QUICK_SAVES_MS = 1500

interface AutoMove {
  id: string
  at: number
  action: MonopolyAction
}

/** The next computer or absent move, soonest first: one action at a time. */
function nextAuto(s: State): AutoMove | null {
  let best: AutoMove | null = null
  const rota = active(s)
  const first = rota.length > 0 ? s.n % rota.length : 0
  for (let i = 0; i < rota.length; i++) {
    const id = rota[(first + i) % rota.length]
    if (id === undefined) continue
    const away = s.away[id]
    if (!isBot(id) && away === undefined) continue
    let at = Math.max(s.busyUntil + thinkMs(s, id), s.fumbleUntil)
    if (away !== undefined) at = Math.max(at, away + AWAY_MS)
    if (s.turn === id && s.step === 'roll') at = Math.max(at, ...closedBy(s, id).filter((r) => r.owner !== id).map((r) => r.holdUntil))
    if (best && at >= best.at) continue
    const action = botMove(s, id, at)
    if (!action) continue
    // Bookkeeping needs no thinking: the table is only watching a hand count its money.
    if (QUICK_MOVES.has(action.type)) at = Math.max(at - QUICK_SAVES_MS, s.busyUntil + 120, s.fumbleUntil)
    if (!best || at < best.at) best = { id, at, action }
  }
  return best
}

/** After every move: debts that can be paid, a move waiting on one, then the clocks. */
export function tidy(s: State): void {
  if (s.phase !== 'over') {
    collect(s)
    const held = s.pendingMove
    if (held && s.debts.length === 0 && !s.auction) {
      s.pendingMove = null
      walkAndLand(s, held.who, held.steps)
      collect(s)
    }
  }
  if (s.phase === 'over') return
  armClocks(s)
  s.botAt = nextAuto(s)?.at ?? 0
}

/** Bot brain's last word on a debt whose clock has run out: raise it if it can be raised, or bankruptcy. */
function foreclose(s: State, who: string): void {
  for (let i = 0; i < 80; i++) {
    collect(s)
    const d = s.debts.find((x) => x.who === who)
    if (!d) return
    const action = raiseCash(s, who, d.amount)
    const refused = action.type === 'mortgage' ? mortgage(s, who, action.tile) : action.type === 'sell' ? sell(s, who, action.tile) : 'bust'
    if (refused === null) continue
    bust(s, who, d.to === POT ? BANK : d.to, 'bankrupt')
    return
  }
}

/** Every clock that has run out. */
function runClocks(s: State): void {
  for (const t of [...s.trades]) {
    if (s.now < t.until) continue
    s.trades = s.trades.filter((x) => x.id !== t.id)
    say(s, { k: 'tradeNo', id: t.id, from: t.from, to: t.to, how: 'expired' })
  }
  if (s.auction && s.now >= s.auction.until) closeAuction(s)
  for (const d of [...s.debts]) {
    if (s.phase === 'over') return
    if (s.debts.includes(d) && d.until > 0 && s.now >= d.until) foreclose(s, d.who)
  }
  if (s.phase === 'over' || s.debts.length > 0 || s.auction || keyOf(s) !== s.clockKey || s.now < s.until) return
  if (s.phase === 'pick') forcePick(s)
  else if (s.phase === 'order') forceOrder(s)
  else if (s.step === 'roll' && s.turn) doRoll(s, s.turn)
  else if (s.step === 'decide') declineDeed(s)
  else if (s.step === 'after') endTurn(s)
}

/** The host's clock fired. */
export function wakeUp(s: State): State {
  let t = s
  runClocks(t)
  if (t.phase !== 'over' && t.botAt > 0 && t.now >= t.botAt) {
    collect(t)
    const move = nextAuto(t)
    if (move && move.at <= t.now) {
      const trial = structuredClone(t)
      const error = perform(trial, move.id, move.action)
      if (error === null) {
        t = trial
      } else {
        t.fumbles += 1
        t.fumbleUntil = t.now + 1000
      }
    }
  }
  tidy(t)
  return t
}

/** When the host's clock next needs to fire. */
export function nextWake(s: State): number | null {
  if (s.phase === 'over') return null
  const times: number[] = s.trades.map((t) => t.until)
  if (s.auction) times.push(s.auction.until)
  for (const d of s.debts) times.push(d.until)
  if (s.debts.length === 0 && !s.auction) times.push(s.until)
  if (s.botAt > 0) times.push(s.botAt)
  return times.length > 0 ? Math.min(...times) : null
}
