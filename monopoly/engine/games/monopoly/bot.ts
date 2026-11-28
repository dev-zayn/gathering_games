import { BAIL, DEEDS, GROUP_ORDER, GROUP_TILES, deedAt, mortgageOf, streetAt, unmortgageOf } from '../../../shared/data/board'
import { TOKEN_IDS } from '../../../shared/data/tokens'
import type { MonopolyAction, TradeSide, TradeView } from '../../../shared/protocol'
import { groupBuilt, groupsHeld, hasSet, inSet, ownedBy, raisable, spendable, stationRent, stationsOf, streetRent, utilitiesOf, utilityTimes } from './assets'
import { debtOf } from './money'
import { buildError, sellError, mortgageError, unmortgageError } from './moves-build'
import { offerGood } from './moves-trade'
import { P, active, isBot, isOut, rollHeldUntil, type State } from './rules'

// The computer's brain, also used for a human whose phone has gone: one action
// at a time, pure over the state. It buys with a reserve, bids to a value,
// builds evenly with a reserve scaled to the danger ahead, raises cash cheaply,
// and trades only when the numbers say so.

const clamp = (n: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, n))

const priceOf = (tile: number): number => deedAt(tile)?.price ?? 0

/** The worst rent a rival could charge me next: how much cash to keep. */
function worstRent(s: State, me: string): number {
  let worst = 0
  for (const tile of DEEDS) {
    const t = s.tiles[tile]
    if (!t || t.owner === me || t.mortgaged) continue
    const kind = deedAt(tile)?.kind
    const rent = kind === 'street' ? streetRent(s, tile) : kind === 'station' ? stationRent(s, t.owner) : utilityTimes(s, t.owner) * 7
    worst = Math.max(worst, rent)
  }
  return worst
}

export const reserveOf = (s: State, me: string): number => clamp(50 + Math.round(worstRent(s, me) * 0.5), 75, 450)

/** Deeds of this street's colour: mine, a rival's most. */
function groupStand(s: State, me: string, tile: number): { completes: boolean; blocks: boolean; mine: number } {
  const st = streetAt(tile)
  if (!st) return { completes: false, blocks: false, mine: 0 }
  const others = GROUP_TILES[st.group].filter((t) => t !== tile)
  const owners = others.map((t) => s.tiles[t]?.owner ?? null)
  const mine = owners.filter((o) => o === me).length
  const first = owners[0] ?? null
  return { completes: mine === others.length, blocks: first !== null && first !== me && owners.every((o) => o === first), mine }
}

/** What a deed is worth to me, in dinars. */
function deedValue(s: State, me: string, tile: number): number {
  const d = deedAt(tile)
  if (!d) return 0
  if (d.kind === 'station') return d.price * (1 + 0.25 * stationsOf(s, me))
  if (d.kind === 'utility') return d.price * (utilitiesOf(s, me) > 0 ? 1.2 : 0.8)
  const g = groupStand(s, me, tile)
  return d.price * (g.completes ? 2 : g.blocks ? 1.5 : g.mine > 0 ? 1.25 : 1)
}

/** The next mortgage or sale, cheapest first; `bankrupt` once it cannot be raised at all. */
export function raiseCash(s: State, me: string, need: number): MonopolyAction {
  if (raisable(s, me) < need) return { type: 'bankrupt' }
  const mine = ownedBy(s, me)
  const toMortgage = mine.filter((t) => mortgageError(s, me, t) === null).sort((a, b) => Number(inSet(s, me, a)) - Number(inSet(s, me, b)) || priceOf(a) - priceOf(b))
  const m = toMortgage[0]
  if (m !== undefined) return { type: 'mortgage', tile: m }
  const toSell = mine.filter((t) => sellError(s, me, t) === null).sort((a, b) => (streetAt(a)?.build ?? 0) - (streetAt(b)?.build ?? 0))
  const b = toSell[0]
  if (b !== undefined) return { type: 'sell', tile: b }
  return { type: 'bankrupt' }
}

function auctionMove(s: State, me: string): MonopolyAction | null {
  const a = s.auction
  if (!a || !a.bidders.includes(me) || a.passed.includes(me) || a.high?.who === me) return null
  const cash = P(s, me).cash
  const floor = a.high ? a.high.amount + 1 : a.min
  let limit: number
  let opening: number
  if (a.lot.kind === 'deed') {
    const value = deedValue(s, me, a.lot.tile)
    const g = groupStand(s, me, a.lot.tile)
    limit = Math.min(value, cash - (g.completes ? 25 : Math.round(reserveOf(s, me) / 2)))
    opening = Math.round(value / 2)
  } else {
    limit = Math.min(a.min * 2, cash - Math.round(reserveOf(s, me) / 3))
    opening = a.min
  }
  if (floor > limit) return { type: 'bidPass' }
  const jump = Math.max(1, Math.round(limit / 10))
  return { type: 'bid', amount: Math.floor(Math.min(limit, a.high ? floor + jump : Math.max(floor, opening))) }
}

/** A few buildings a turn: the table is watching, and a street at a time beats a block of it. */
const BUILDS_A_TURN = 3

/** Buildings this player has raised since their turn began. */
function builtThisTurn(s: State, me: string): number {
  let built = 0
  for (let i = s.log.length - 1; i >= 0; i--) {
    const e = s.log[i]?.e
    if (e?.k === 'turn' && e.who === me) break
    if (e?.k === 'level' && e.why === 'build' && e.owner === me) built += 1
  }
  return built
}

/** The best street to raise, keeping the reserve. */
function buildMove(s: State, me: string): MonopolyAction | null {
  if (builtThisTurn(s, me) >= BUILDS_A_TURN) return null
  const keep = reserveOf(s, me)
  let best: { tile: number; gain: number } | null = null
  for (const g of groupsHeld(s, me)) {
    for (const tile of GROUP_TILES[g]) {
      if (buildError(s, me, tile) !== null) continue
      const st = streetAt(tile)
      if (!st || spendable(s, me) < st.build + keep) continue
      const level = s.tiles[tile]?.level ?? 0
      const gain = ((st.rent[level + 1] ?? 0) - (st.rent[level] ?? 0)) / st.build
      if (!best || gain > best.gain) best = { tile, gain }
    }
  }
  return best && { type: 'build', tile: best.tile }
}

/** Lifts a mortgage when rich: first what lets a whole set work. */
function liftMove(s: State, me: string): MonopolyAction | null {
  const keep = reserveOf(s, me) * 2 + 100
  const costOf = (t: number): number => {
    const d = deedAt(t)
    return d ? unmortgageOf(d) : 0
  }
  const lift = ownedBy(s, me)
    .filter((t) => unmortgageError(s, me, t) === null && P(s, me).cash >= costOf(t) + keep)
    .sort((a, b) => Number(inSet(s, me, b)) - Number(inSet(s, me, a)) || priceOf(b) - priceOf(a))[0]
  return lift === undefined ? null : { type: 'unmortgage', tile: lift }
}

/** What holding this deed is worth to me, with these coming and going. */
function holdValue(s: State, me: string, tile: number, coming: readonly number[]): number {
  const d = deedAt(tile)
  const t = s.tiles[tile]
  if (!d) return 0
  const base = t?.mortgaged ? d.price / 2 : d.price
  const holds = (x: number) => s.tiles[x]?.owner === me || coming.includes(x)
  if (d.kind === 'street') {
    const tiles = GROUP_TILES[d.group]
    if (tiles.every(holds)) return base + d.price * 2
    return base + (tiles.some((x) => x !== tile && holds(x)) ? d.price / 4 : 0)
  }
  return base + d.price * 0.2 * (d.kind === 'station' ? stationsOf(s, me) : utilitiesOf(s, me))
}

/** How the trade looks from where I sit: what comes in against what goes out. */
export function tradeWorks(s: State, me: string, other: string, gets: TradeSide, gives: TradeSide): boolean {
  let incoming = gets.cash + gets.cards * 50
  for (const t of gets.tiles) incoming += holdValue(s, me, t, gets.tiles)
  let outgoing = gives.cash + gives.cards * 50
  for (const t of gives.tiles) {
    const d = deedAt(t)
    if (!d) continue
    outgoing += holdValue(s, me, t, [])
    if (d.kind !== 'street') continue
    // Breaking my own set is dear, and handing a rival theirs is dearer than the deed.
    if (hasSet(s, me, d.group)) outgoing += d.price * 2
    const theirs = (x: number) => s.tiles[x]?.owner === other || gives.tiles.includes(x)
    if (GROUP_TILES[d.group].every(theirs)) outgoing += d.price * 2
  }
  return incoming >= outgoing * 1.1 && P(s, me).cash - gives.cash + gets.cash >= 50
}

function answerMove(s: State, me: string, t: TradeView): MonopolyAction {
  if (!offerGood(s, t)) return { type: 'reject', id: t.id }
  return tradeWorks(s, me, t.from, t.give, t.get) ? { type: 'accept', id: t.id } : { type: 'reject', id: t.id }
}

/** A trade to complete a set: a swap if each completes the other's, otherwise cash. Every few rounds. */
function proposeMove(s: State, me: string): MonopolyAction | null {
  if (s.trades.some((t) => t.from === me)) return null
  const last = s.offerRound[me]
  if (last !== undefined && s.round - last < 4) return null
  const keep = reserveOf(s, me)
  const cash = spendable(s, me)
  for (const g of GROUP_ORDER) {
    const tiles = GROUP_TILES[g]
    const missing = tiles.filter((t) => s.tiles[t]?.owner !== me)
    const want = missing[0]
    if (want === undefined || missing.length !== 1 || groupBuilt(s, g)) continue
    const t = s.tiles[want]
    const d = deedAt(want)
    if (!t || !d || isOut(s, t.owner)) continue
    const swap = ownedBy(s, me).find((mine) => {
      const st = streetAt(mine)
      if (!st || st.group === g || groupBuilt(s, st.group) || hasSet(s, me, st.group)) return false
      return GROUP_TILES[st.group].every((x) => x === mine || s.tiles[x]?.owner === t.owner) && (deedAt(mine)?.price ?? 0) <= d.price * 1.2
    })
    if (swap !== undefined) {
      const given = deedAt(swap)?.price ?? 0
      const sweetener = Math.max(0, Math.ceil(d.price * 3.3 - given * 3) + 1)
      if (cash - sweetener >= keep) return { type: 'offer', to: t.owner, give: { cash: sweetener, tiles: [swap], cards: 0 }, get: { cash: 0, tiles: [want], cards: 0 } }
    }
    const pay = Math.ceil(d.price * 3.4)
    if (cash - pay >= keep) return { type: 'offer', to: t.owner, give: { cash: pay, tiles: [], cards: 0 }, get: { cash: 0, tiles: [want], cards: 0 } }
  }
  return null
}

/** A mortgage toward a deed that completes a set, if mortgaging alone gets there. */
function raiseToBuy(s: State, me: string, price: number): MonopolyAction | null {
  const spare = ownedBy(s, me).filter((t) => mortgageError(s, me, t) === null && !inSet(s, me, t))
  const total = spare.reduce((sum, t) => {
    const d = deedAt(t)
    return sum + (d ? mortgageOf(d) : 0)
  }, 0)
  const tile = [...spare].sort((a, b) => priceOf(a) - priceOf(b))[0]
  return tile !== undefined && P(s, me).cash + total >= price ? { type: 'mortgage', tile } : null
}

function decideMove(s: State, me: string): MonopolyAction {
  const tile = s.offer ?? -1
  const d = deedAt(tile)
  if (!d) return { type: 'decline' }
  const cash = P(s, me).cash
  const g = groupStand(s, me, tile)
  if (cash < d.price) return (g.completes ? raiseToBuy(s, me, d.price) : null) ?? { type: 'decline' }
  const keep = g.completes ? 0 : g.blocks ? 25 : Math.min(reserveOf(s, me), 150)
  return cash - d.price >= keep ? { type: 'buy' } : { type: 'decline' }
}

/** Out early while the deeds are still there to buy; late, a cell is the safest place on the board. */
function jailMove(s: State, me: string): MonopolyAction | null {
  const p = P(s, me)
  const free = DEEDS.filter((t) => !s.tiles[t]).length
  if (free < 8) return null
  if (p.cards.length > 0) return { type: 'bail', how: 'card' }
  return p.cash >= BAIL + reserveOf(s, me) ? { type: 'bail', how: 'pay' } : null
}

export function botMove(s: State, me: string, now: number): MonopolyAction | null {
  const p = s.p[me]
  if (!p || isOut(s, me) || s.phase === 'over') return null
  if (s.phase === 'pick') {
    if (p.token !== null) return null
    const taken = new Set(active(s).map((id) => P(s, id).token))
    const seed = (Number(me.slice(4)) || me.length) % TOKEN_IDS.length
    const token = [...TOKEN_IDS.slice(seed), ...TOKEN_IDS.slice(0, seed)].find((x) => !taken.has(x))
    return token ? { type: 'pick', token } : null
  }
  if (s.phase === 'order') return s.orderAmong.includes(me) && !s.orderRolls[me] ? { type: 'orderRoll' } : null
  const debt = debtOf(s, me)
  if (debt) return raiseCash(s, me, debt.amount)
  if (s.rents.some((r) => r.owner === me)) return { type: 'askRent' }
  // A trade waits on its own clock for an absent human: the brain does not give away their deeds.
  if (isBot(me)) {
    const t = s.trades.find((x) => x.to === me)
    if (t) return answerMove(s, me, t)
  }
  if (s.auction) return auctionMove(s, me)
  if (s.debts.length > 0 || s.pendingMove || s.turn !== me) return null
  switch (s.step) {
    case 'decide':
      return decideMove(s, me)
    case 'roll': {
      const improve = liftMove(s, me) ?? buildMove(s, me) ?? (isBot(me) ? proposeMove(s, me) : null)
      if (improve) return improve
      if (p.jail !== null) {
        const out = jailMove(s, me)
        if (out) return out
      }
      if (rollHeldUntil({ ...s, now }, me) > 0) return null
      return { type: 'roll' }
    }
    case 'after':
      return liftMove(s, me) ?? buildMove(s, me) ?? { type: 'end' }
    case 'auction':
      return null
  }
}
