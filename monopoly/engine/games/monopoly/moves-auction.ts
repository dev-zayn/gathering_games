import { BID_START, GROUP_TILES, HOTEL_LEVEL, streetAt, type GroupId } from '../../../shared/data/board'
import { BANK, type Lot } from '../../../shared/protocol'
import { endTurn } from './flow'
import { owedBy } from './assets'
import { charge } from './money'
import { announceSets, raiseLevel, risesTo } from './moves-build'
import { AUCTION_BID_MS, AUCTION_OPEN_MS, P, active, say, type Back, type State } from './rules'

// The hammer: any bidder, no turn order, the clock or the last one standing
// closes it. A deed goes to the winner; a building lands on their own street.

export function openAuction(s: State, lot: Lot, min: number, back: Back, bidders: string[]): void {
  s.back = back
  s.step = 'auction'
  say(s, { k: 'auctionOpen', lot, min })
  s.auction = { lot, min, high: null, until: s.busyUntil + AUCTION_OPEN_MS, passed: [], bidders }
}

/** The decider said no, or ran out of time: the deed goes under the hammer. */
export function declineDeed(s: State): void {
  const tile = s.offer
  if (tile === null || !s.turn) return
  s.offer = null
  say(s, { k: 'declined', who: s.turn, tile })
  openAuction(s, { kind: 'deed', tile }, BID_START, s.again ? 'roll' : 'after', active(s))
}

/** Where a won building lands: the street they were after if they asked, else their highest-rent legal one. */
function landingFor(s: State, who: string, kind: 'house' | 'hotel', group: GroupId): number | null {
  if (kind === 'house' && s.houses <= 0) return null
  if (kind === 'hotel' && s.hotels <= 0) return null
  const fits = (t: number): boolean => {
    const next = risesTo(s, who, t)
    return next !== null && (next === HOTEL_LEVEL) === (kind === 'hotel')
  }
  const here = GROUP_TILES[group].filter(fits)
  const pool = here.length > 0 ? here : Object.values(GROUP_TILES).flat().filter(fits)
  const rentOf = (t: number) => {
    const level = s.tiles[t]?.level ?? 0
    return streetAt(t)?.rent[level + 1] ?? 0
  }
  return [...pool].sort((a, b) => (s.tiles[a]?.level ?? 0) - (s.tiles[b]?.level ?? 0) || rentOf(b) - rentOf(a))[0] ?? null
}

/** The next deed of a bankrupt's, or back to the turn. */
export function afterHammer(s: State): void {
  const next = s.queue.shift()
  if (next !== undefined) {
    openAuction(s, { kind: 'deed', tile: next }, BID_START, s.back, active(s))
    return
  }
  if (s.back === 'next') {
    s.step = 'after'
    endTurn(s)
    return
  }
  s.step = s.back
}

export function closeAuction(s: State): void {
  const a = s.auction
  if (!a) return
  s.auction = null
  const high = a.high
  const lot = a.lot
  if (!high) {
    say(s, { k: 'auctionVoid', lot })
  } else if (lot.kind === 'deed') {
    s.tiles[lot.tile] = { owner: high.who, level: 0, mortgaged: false }
    say(s, { k: 'auctionWon', who: high.who, amount: high.amount, lot })
    charge(s, high.who, BANK, high.amount, 'auction', lot.tile)
    P(s, high.who).stats.bought += 1
    announceSets(s, high.who, [lot.tile])
  } else {
    const tile = landingFor(s, high.who, lot.kind, lot.group)
    if (tile === null) {
      say(s, { k: 'auctionVoid', lot })
    } else {
      say(s, { k: 'auctionWon', who: high.who, amount: high.amount, lot })
      charge(s, high.who, BANK, high.amount, 'auction', tile)
      raiseLevel(s, tile, 'auction')
      P(s, high.who).stats.built += 1
    }
  }
  afterHammer(s)
}

/** Only the high bidder left, or nobody at all. */
export function closeIfDone(s: State): void {
  const a = s.auction
  if (!a) return
  const left = a.bidders.filter((id) => !a.passed.includes(id))
  if (a.high ? left.every((id) => id === a.high?.who) : left.length === 0) closeAuction(s)
}

export function bid(s: State, me: string, amount: unknown): string | null {
  const a = s.auction
  if (s.phase !== 'play' || !a) return 'ماكو مزاد'
  if (!a.bidders.includes(me)) return 'هالمزاد مو إلك'
  if (a.passed.includes(me)) return 'انسحبت من هالمزاد'
  if (a.high?.who === me) return 'انت أعلى واحد هسه'
  if (typeof amount !== 'number' || !Number.isInteger(amount)) return 'المبلغ مو صحيح'
  if (amount < (a.high ? a.high.amount + 1 : a.min)) return 'لازم تزيد على أعلى مزايدة'
  if (amount > P(s, me).cash - owedBy(s, me)) return 'ما عندك فلوس كافية'
  a.high = { who: me, amount }
  say(s, { k: 'bid', who: me, amount })
  a.until = Math.max(a.until, s.busyUntil + AUCTION_BID_MS)
  closeIfDone(s)
  return null
}

export function bidPass(s: State, me: string): string | null {
  const a = s.auction
  if (s.phase !== 'play' || !a) return 'ماكو مزاد'
  if (!a.bidders.includes(me)) return 'هالمزاد مو إلك'
  if (a.passed.includes(me)) return 'انسحبت خلاص'
  if (a.high?.who === me) return 'انت أعلى واحد، ما تگدر تنسحب'
  a.passed.push(me)
  say(s, { k: 'bidPass', who: me })
  closeIfDone(s)
  return null
}
