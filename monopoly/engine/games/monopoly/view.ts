import { BAIL, DEEDS, deedAt } from '../../../shared/data/board'
import type { Can, MonopolyView, PlayerStats, PlayerView } from '../../../shared/protocol'
import { nameOf, type Ctx } from '../../engine'
import { isTradable, owedBy, ownedBy, raisable, worth } from './assets'
import { debtOf } from './money'
import { buildError, mortgageError, sellError, unmortgageError } from './moves-build'
import { P, VIEW_LOG, isBot, isOut, rollHeldUntil, type State } from './rules'

// One phone's view: the table, its own keys, its own trades.

const NO_KEYS: Can = {
  pick: false, orderRoll: false, roll: false, rollHeldUntil: 0, bailPay: false, bailCard: false, buy: false, decline: false, end: false,
  bid: false, askRent: false, bankrupt: false, offer: false, build: [], sell: [], mortgage: [], unmortgage: [], tradable: [],
}

export const nameFor = (s: State, ctx: Ctx, id: string): string => s.botNames[id] ?? nameOf(ctx, id)

function canOf(s: State, me: string, now: number): Can {
  const p = s.p[me]
  if (!p || isOut(s, me) || s.phase === 'over') return NO_KEYS
  if (s.phase === 'pick') return { ...NO_KEYS, pick: p.token === null }
  if (s.phase === 'order') return { ...NO_KEYS, orderRoll: s.orderAmong.includes(me) && !s.orderRolls[me] }
  const mine = ownedBy(s, me)
  const myTurn = s.turn === me && s.debts.length === 0 && !s.pendingMove
  const rolling = myTurn && s.step === 'roll'
  const debt = debtOf(s, me)
  const a = s.auction
  const offerDeed = s.offer === null ? null : deedAt(s.offer)
  return {
    ...NO_KEYS,
    roll: rolling,
    rollHeldUntil: rolling ? rollHeldUntil({ ...s, now }, me) : 0,
    bailPay: rolling && p.jail !== null && p.cash >= BAIL,
    bailCard: rolling && p.jail !== null && p.cards.length > 0,
    buy: myTurn && s.step === 'decide' && offerDeed !== null && p.cash >= offerDeed.price,
    decline: myTurn && s.step === 'decide',
    end: myTurn && s.step === 'after',
    bid: a !== null && a.bidders.includes(me) && !a.passed.includes(me) && a.high?.who !== me && p.cash - owedBy(s, me) >= (a.high ? a.high.amount + 1 : a.min),
    askRent: s.rents.some((r) => r.owner === me),
    bankrupt: debt !== null && raisable(s, me) < debt.amount,
    offer: !s.trades.some((t) => t.from === me),
    build: mine.filter((t) => buildError(s, me, t) === null),
    sell: mine.filter((t) => sellError(s, me, t) === null),
    mortgage: mine.filter((t) => mortgageError(s, me, t) === null),
    unmortgage: mine.filter((t) => unmortgageError(s, me, t) === null),
    tradable: DEEDS.filter((t) => isTradable(s, t)),
  }
}

/** Long games thin the chart to what fits in a frame. */
function thin(list: readonly number[], most: number): number[] {
  if (list.length <= most) return [...list]
  return Array.from({ length: most }, (_, i) => list[Math.round((i * (list.length - 1)) / (most - 1))] ?? 0)
}

function statsOf(s: State): Record<string, PlayerStats> | null {
  if (s.phase !== 'over') return null
  return Object.fromEntries(s.order.map((id) => {
    const st = P(s, id).stats
    return [id, { ...st, worthByRound: thin(st.worthByRound, 24) }]
  }))
}

/** The table's clock as this moment reads it: a debt or an auction pauses the turn's. */
function clockOf(s: State): number {
  if (s.phase === 'over') return 0
  if (s.debts.length > 0) return Math.min(...s.debts.map((d) => d.until))
  return s.auction?.until ?? s.until
}

export function viewOf(s: State, ctx: Ctx, me: string): MonopolyView {
  const players: PlayerView[] = s.order.map((id) => {
    const p = P(s, id)
    return {
      id,
      name: nameFor(s, ctx, id),
      bot: isBot(id),
      connected: isBot(id) || ctx.connected.has(id),
      you: id === me,
      token: p.token,
      cash: p.cash,
      tile: p.at,
      jail: p.jail,
      jailCards: p.cards.length,
      out: isOut(s, id),
      worth: worth(s, id),
    }
  })
  return {
    game: 'monopoly',
    options: s.options,
    phase: s.phase,
    step: s.step,
    round: s.round,
    turn: s.turn,
    until: clockOf(s),
    busyUntil: s.busyUntil,
    dice: s.dice,
    players,
    tiles: DEEDS.flatMap((tile) => {
      const t = s.tiles[tile]
      return t ? [{ tile, owner: t.owner, level: t.level, mortgaged: t.mortgaged }] : []
    }),
    houses: s.houses,
    hotels: s.hotels,
    pot: s.pot,
    offer: s.offer,
    auction: s.auction,
    rents: s.rents,
    debts: s.debts.map((d) => ({ who: d.who, to: d.to, amount: d.amount, until: d.until, raisable: raisable(s, d.who) })),
    trades: s.trades.filter((t) => t.from === me || t.to === me),
    orderRolls: s.phase === 'play' || s.phase === 'over' ? {} : s.orderRolls,
    endsAt: s.endsAt,
    log: s.log.slice(-VIEW_LOG),
    can: canOf(s, me, ctx.now),
    winner: s.winner,
    stats: statsOf(s),
    outOrder: s.out,
  }
}

/** The turn alert's words: only for what waits on this phone alone. */
export function promptOf(s: State, ctx: Ctx, me: string): string | null {
  if (s.phase !== 'play' || !s.p[me] || isOut(s, me)) return null
  const debt = debtOf(s, me)
  if (debt) return `عليك دين ${String(debt.amount)}: دبّر فلوسك!`
  const owed = s.rents.find((r) => r.owner === me)
  if (owed) return `اطلب الإيجار من ${nameFor(s, ctx, owed.payer)}!`
  const t = s.trades.find((x) => x.to === me)
  if (t) return `${nameFor(s, ctx, t.from)} عنده عرض إلك`
  if (s.turn !== me || s.debts.length > 0 || s.pendingMove) return null
  if (s.step === 'roll') return P(s, me).jail === null ? 'دورك! ارمي الزار' : 'دورك وانت بالتوقيف: شنو تسوّي؟'
  if (s.step === 'decide') {
    const d = s.offer === null ? null : deedAt(s.offer)
    return d ? `تشتري ${d.name} لو تروح للمزاد؟` : null
  }
  return null
}

