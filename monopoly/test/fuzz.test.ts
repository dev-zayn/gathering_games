import { describe, expect, test } from 'bun:test'
import { isRefusal } from '@engine/engine'
import { monopoly } from '@engine/games/monopoly'
import type { State } from '@engine/games/monopoly/rules'
import { DEEDS, type GroupId } from '@shared/data/board'
import { TOKEN_IDS } from '@shared/data/tokens'
import { DEFAULT_OPTIONS, type Can, type MonopolyAction, type MonopolyOptions, type MonopolyView } from '@shared/protocol'
import { applyEvent, shownOf } from '@shared/shown'
import { ctxOf, noteUneven, soundness } from './helpers'

// Random humans pressing every key their phone shows, next to computer players,
// with phones dropping out and the clock running. Whatever a phone is offered
// must be accepted (`can` is exact), and the table must stay sound.

const any = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)] as T
const chance = (p: number): boolean => Math.random() < p

function keysOf(v: MonopolyView, me: string): MonopolyAction[] {
  const c: Can = v.can
  const keys: MonopolyAction[] = []
  if (c.pick) {
    const taken = v.players.map((p) => p.token)
    const token = TOKEN_IDS.find((t) => !taken.includes(t))
    if (token) keys.push({ type: 'pick', token })
  }
  if (c.orderRoll) keys.push({ type: 'orderRoll' })
  if (c.roll && c.rollHeldUntil === 0) keys.push({ type: 'roll' }, { type: 'roll' }, { type: 'roll' })
  if (c.bailPay) keys.push({ type: 'bail', how: 'pay' })
  if (c.bailCard) keys.push({ type: 'bail', how: 'card' })
  if (c.buy) keys.push({ type: 'buy' }, { type: 'buy' })
  if (c.decline) keys.push({ type: 'decline' })
  if (c.end) keys.push({ type: 'end' }, { type: 'end' })
  const a = v.auction
  const self = v.players.find((p) => p.id === me)
  if (c.bid && a && self) {
    const floor = a.high ? a.high.amount + 1 : a.min
    keys.push({ type: 'bid', amount: floor }, { type: 'bid', amount: Math.floor(floor + Math.random() * (self.cash - floor)) })
  }
  if (a && a.bidders.includes(me) && !a.passed.includes(me) && a.high?.who !== me) keys.push({ type: 'bidPass' })
  if (c.askRent) keys.push({ type: 'askRent' }, { type: 'askRent' })
  if (c.bankrupt) keys.push({ type: 'bankrupt' })
  for (const tile of c.build) keys.push({ type: 'build', tile }, { type: 'build', tile })
  for (const tile of c.sell) keys.push({ type: 'sell', tile })
  for (const tile of c.mortgage) keys.push({ type: 'mortgage', tile })
  for (const tile of c.unmortgage) keys.push({ type: 'unmortgage', tile })
  const open = v.trades.filter((t) => t.to === me)
  for (const t of open) keys.push({ type: 'accept', id: t.id }, { type: 'reject', id: t.id })
  for (const t of v.trades.filter((x) => x.from === me)) keys.push({ type: 'cancelOffer', id: t.id })
  if (c.offer && self && v.phase === 'play') {
    const others = v.players.filter((p) => !p.out && p.id !== me)
    const other = others.length > 0 ? any(others) : null
    const free = (id: string, cash: number) => cash - (a?.high?.who === id ? a.high.amount : 0) - v.debts.reduce((sum, d) => sum + (d.who === id ? d.amount : 0), 0)
    if (other && (free(me, self.cash) >= 1 || free(other.id, other.cash) >= 1)) {
      const mine = v.tiles.filter((t) => t.owner === me && c.tradable.includes(t.tile)).map((t) => t.tile)
      const theirs = v.tiles.filter((t) => t.owner === other.id && c.tradable.includes(t.tile)).map((t) => t.tile)
      keys.push({
        type: 'offer',
        to: other.id,
        give: { cash: free(me, self.cash) >= 1 ? 1 + Math.floor(Math.random() * Math.min(free(me, self.cash), 300)) : 0, tiles: mine.filter(() => chance(0.3)), cards: self.jailCards > 0 && chance(0.3) ? 1 : 0 },
        get: { cash: free(other.id, other.cash) >= 1 ? 1 : 0, tiles: theirs.filter(() => chance(0.3)), cards: other.jailCards > 0 && chance(0.3) ? 1 : 0 },
      })
    }
  }
  return keys
}

interface Seen {
  steps: number
  keys: number
  overs: number
  shortBreaks: number
  shortAuctions: number
  debts: number
}

const seen: Seen = { steps: 0, keys: 0, overs: 0, shortBreaks: 0, shortAuctions: 0, debts: 0 }

function checked(prev: State, s: State, humans: readonly string[], now: number, uneven: Set<GroupId>): void {
  seen.steps += 1
  const fresh = s.log.filter((l) => l.n > prev.n)
  for (const l of fresh) {
    if (l.e.k === 'level' && l.e.was === 5 && l.e.level < 4 && l.e.why === 'sell') seen.shortBreaks += 1
    if (l.e.k === 'auctionOpen' && l.e.lot.kind !== 'deed') seen.shortAuctions += 1
    if (l.e.k === 'debt') seen.debts += 1
  }
  noteUneven(uneven, s, fresh.map((l) => l.e))
  const broken = soundness(s, uneven)
  if (broken) throw new Error(`${broken} after ${JSON.stringify(fresh.map((l) => l.e))}`)
  expect(s.fumbles).toBe(0)
  const ctx = ctxOf(humans, now)
  const me = humans[0] ?? ''
  const shown = shownOf(monopoly.view(prev, ctx, me).view)
  for (const l of fresh) applyEvent(shown, l.e)
  expect(shown).toEqual(shownOf(monopoly.view(s, ctx, me).view))
  for (const id of humans) {
    const v = monopoly.view(s, ctx, id).view
    if (JSON.stringify(v).length > 12 * 1024) throw new Error('view too big')
    // Nobody sees an offer they are not in.
    for (const t of v.trades) expect(t.from === id || t.to === id).toBe(true)
    // Spot checks that the keys are exact.
    if (chance(0.02)) {
      for (const tile of DEEDS) {
        if (v.can.build.includes(tile)) continue
        expect(isRefusal(monopoly.act(s, ctx, id, { type: 'build', tile }))).toBe(true)
      }
    }
  }
}

function playOut(humans: string[], options: MonopolyOptions): State {
  let now = 9_000_000
  const here = new Set(humans)
  const ctx = (at: number) => ctxOf(humans, at, [...here])
  let s = monopoly.settle(monopoly.start(ctx(now), options), ctx(now))
  const uneven = new Set<GroupId>()
  for (let step = 0; step < 6000; step++) {
    if (s.phase === 'over') return s
    const at = monopoly.wakeAt?.(s) ?? null
    if (at === null) throw new Error('nothing to wake for')
    if (chance(0.01) && humans.length > 0) {
      const id = any(humans)
      if (here.has(id)) here.delete(id)
      else here.add(id)
      const prev = s
      s = monopoly.settle(s, ctx(now))
      checked(prev, s, humans, now, uneven)
      continue
    }
    const pressing = [...here].filter(() => chance(0.5))
    const who = pressing.length > 0 && chance(0.9) ? any(pressing) : null
    const v = who ? monopoly.view(s, ctx(now), who).view : null
    const keys = who && v ? keysOf(v, who) : []
    if (who && keys.length > 0 && now + 50 < at) {
      now += Math.floor(Math.random() * 50)
      const key = chance(0.002) ? ({ type: 'resign' } as const) : any(keys)
      const prev = s
      const next = monopoly.act(s, ctx(now), who, key)
      if (isRefusal(next)) {
        // An offer gone stale is the one thing the keys do not show: acceptance re-checks it.
        if (key.type === 'accept') continue
        throw new Error(`${who} was shown ${JSON.stringify(key)} but: ${next.error}; step ${s.step}`)
      }
      s = monopoly.settle(next, ctx(now))
      seen.keys += 1
      checked(prev, s, humans, now, uneven)
      continue
    }
    now = Math.max(now, at)
    const prev = s
    const woken = monopoly.wake?.(s, ctx(now))
    if (!woken) throw new Error('no clock')
    s = monopoly.settle(woken, ctx(now))
    checked(prev, s, humans, now, uneven)
    if (s.n === prev.n && (monopoly.wakeAt?.(s) ?? now + 1) <= now) throw new Error(`stuck in ${s.phase}/${s.step}`)
  }
  // A long random game: it is the invariants that matter, not the ending.
  return s
}

describe('random hands on every key', () => {
  test(
    'nothing a phone is shown is refused, and the table stays sound',
    () => {
      for (let game = 0; game < 120; game++) {
        const humans = ['a', 'b', 'c', 'd'].slice(0, 2 + (game % 3))
        const s = playOut(humans, {
          ...DEFAULT_OPTIONS,
          bots: game % 4,
          rent: game % 3 === 0 ? 'auto' : 'ask',
          pot: game % 5 === 0,
          goDouble: game % 6 === 0,
          quickStart: game % 2 === 0,
        })
        if (s.phase === 'over') seen.overs += 1
        expect(s.fumbles).toBe(0)
      }
      expect(seen.keys).toBeGreaterThan(10_000)
    },
    { timeout: 600_000 },
  )
})
