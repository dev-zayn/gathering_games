import { BAIL, DEEDS, deedAt } from '../../../shared/data/board'
import { TOKEN_IDS, isTokenId } from '../../../shared/data/tokens'
import { shuffle } from '../../../shared/random'
import { returnCard } from './assets'
import { endTurn, startTurn } from './flow'
import { fineTo, landed, rollDice, sendToJail, sumOf, walkAndLand } from './land'
import { charge, transfer } from './money'
import { announceSets } from './moves-build'
import { P, active, closedBy, rollHeldUntil, say, type State } from './rules'
import { BANK, type Dice } from '../../../shared/protocol'

// A turn's moves: the tokens, the roll for first, the dice, jail, buying and
// the rent. Each returns an Arabic refusal, or null with the state changed.

function startOrder(s: State): void {
  s.phase = 'order'
  s.orderAmong = active(s)
  s.orderRolls = Object.fromEntries(s.orderAmong.map((id) => [id, null]))
  s.orderEpoch += 1
}

export function maybeEndPick(s: State): void {
  if (s.phase === 'pick' && active(s).every((id) => P(s, id).token !== null)) startOrder(s)
}

export function pickToken(s: State, me: string, token: unknown): string | null {
  if (s.phase !== 'pick') return 'وكت اختيار القطع خلص'
  if (!isTokenId(token)) return 'هاي القطعة مو معروفة'
  if (P(s, me).token !== null) return 'اخترت قطعتك خلاص'
  if (s.order.some((id) => P(s, id).token === token)) return 'واحد لحگك عليها'
  P(s, me).token = token
  say(s, { k: 'picked', who: me, token })
  maybeEndPick(s)
  return null
}

/** The clock ran out: whoever has no token gets a free one. */
export function forcePick(s: State): void {
  for (const id of active(s)) {
    if (P(s, id).token !== null) continue
    const token = TOKEN_IDS.find((t) => !s.order.some((o) => P(s, o).token === t))
    if (!token) continue
    P(s, id).token = token
    say(s, { k: 'picked', who: id, token })
  }
  maybeEndPick(s)
}

function rollForFirst(s: State, who: string): void {
  const dice = rollDice()
  s.dice = dice
  s.orderRolls[who] = dice
  say(s, { k: 'orderRoll', who, dice })
}

/** Quick start: two random deeds each, free. */
function dealDeeds(s: State): void {
  const pile = shuffle(DEEDS)
  for (const id of s.order) {
    if (!active(s).includes(id)) continue
    for (let i = 0; i < 2; i++) {
      const tile = pile.pop()
      if (tile === undefined) return
      s.tiles[tile] = { owner: id, level: 0, mortgaged: false }
      say(s, { k: 'deed', tile, to: id, why: 'deal' })
      announceSets(s, id, [tile])
    }
  }
}

/** Everyone still in the roll has rolled: the highest goes first, ties roll again among themselves. */
export function maybeEndOrder(s: State): void {
  if (s.phase !== 'order') return
  s.orderAmong = s.orderAmong.filter((id) => active(s).includes(id))
  // Everyone tied for first resigned: those left roll again.
  if (s.orderAmong.length === 0) startOrder(s)
  if (s.orderAmong.some((id) => !s.orderRolls[id])) return
  const totals = s.orderAmong.map((id) => sumOf(s.orderRolls[id] ?? null))
  const top = Math.max(...totals)
  const tied = s.orderAmong.filter((_, i) => totals[i] === top)
  if (tied.length > 1) {
    s.orderAmong = tied
    for (const id of tied) s.orderRolls[id] = null
    s.orderEpoch += 1
    say(s, { k: 'orderTie', who: tied })
    return
  }
  const first = tied[0] ?? ''
  const seat = s.seats.indexOf(first)
  s.order = [...s.seats.slice(seat), ...s.seats.slice(0, seat)]
  say(s, { k: 'orderSet', order: [...s.order] })
  s.phase = 'play'
  if (s.options.quickStart) dealDeeds(s)
  startTurn(s, first, 1)
}

export function orderRoll(s: State, me: string): string | null {
  if (s.phase !== 'order') return 'مو وكت رمي الأولوية'
  if (!s.orderAmong.includes(me)) return 'انتظر: الباقين بعد يرمون'
  if (s.orderRolls[me]) return 'رميت خلاص'
  rollForFirst(s, me)
  maybeEndOrder(s)
  return null
}

/** The clock ran out: rolled for them. */
export function forceOrder(s: State): void {
  for (const id of s.orderAmong) if (!s.orderRolls[id]) rollForFirst(s, id)
  maybeEndOrder(s)
}

/** A roll closes every rent nobody asked for, but its own roller's as payer: theirs stays open through a double's second go. */
function closeRents(s: State, roller: string): void {
  const gone = closedBy(s, roller)
  if (gone.length === 0) return
  s.rents = s.rents.filter((r) => !gone.includes(r))
  for (const r of gone) say(s, { k: 'rentMissed', tile: r.tile, owner: r.owner, payer: r.payer, amount: r.amount })
}

function jailTry(s: State, me: string, dice: Dice): void {
  const p = P(s, me)
  const doubles = dice[0] === dice[1]
  const tries = (p.jail ?? 0) + 1
  say(s, { k: 'jailTry', who: me, dice, ok: doubles, tries })
  s.again = false
  s.streak = 0
  if (doubles) {
    p.stats.doubles += 1
    p.jail = null
    say(s, { k: 'released', who: me, how: 'doubles' })
    walkAndLand(s, me, sumOf(dice))
    return
  }
  if (tries < 3) {
    p.jail = tries
    endTurn(s)
    return
  }
  p.jail = null
  say(s, { k: 'released', who: me, how: 'forced' })
  charge(s, me, fineTo(s), BAIL, 'bail')
  if (s.debts.some((d) => d.who === me)) s.pendingMove = { who: me, steps: sumOf(dice) }
  else walkAndLand(s, me, sumOf(dice))
}

/** The dice, thrown by the player or for them when the clock runs out. */
export function doRoll(s: State, me: string): void {
  closeRents(s, me)
  s.rolls += 1
  const dice = rollDice()
  s.dice = dice
  const p = P(s, me)
  if (p.jail !== null) {
    jailTry(s, me, dice)
    return
  }
  const doubles = dice[0] === dice[1]
  s.streak = doubles ? s.streak + 1 : 0
  s.again = doubles
  if (doubles) p.stats.doubles += 1
  say(s, { k: 'roll', who: me, dice, doubles, streak: s.streak })
  if (s.streak >= 3) {
    sendToJail(s, me, 'doubles')
    landed(s)
    return
  }
  walkAndLand(s, me, sumOf(dice))
}

function turnGuard(s: State, me: string): string | null {
  if (s.phase !== 'play') return 'مو هسه'
  if (s.turn !== me) return 'مو دورك'
  if (s.debts.length > 0 || s.pendingMove) return 'ننتظر الدين ينحل'
  if (s.step === 'auction') return 'المزاد بعد شغّال'
  return null
}

export function roll(s: State, me: string): string | null {
  const bad = turnGuard(s, me)
  if (bad) return bad
  if (s.step === 'decide') return 'قرّر على الطابو أول'
  if (s.step !== 'roll') return 'رميت خلاص، خلّص دورك'
  if (rollHeldUntil(s, me) > 0) return 'لحظة، خل صاحب الملك يلحگ يطلب إيجاره'
  doRoll(s, me)
  return null
}

export function bail(s: State, me: string, how: unknown): string | null {
  const bad = turnGuard(s, me)
  if (bad) return bad
  const p = P(s, me)
  if (p.jail === null) return 'انت مو بالتوقيف'
  if (s.step !== 'roll') return 'رميت خلاص'
  if (how === 'pay') {
    if (p.cash < BAIL) return 'ما عندك فلوس كافية'
    transfer(s, me, fineTo(s), BAIL, 'bail')
    p.jail = null
    say(s, { k: 'released', who: me, how: 'pay' })
    return null
  }
  if (how !== 'card') return 'شلون تطلع؟'
  const deck = p.cards.shift()
  if (!deck) return 'ما عندك واسطة'
  returnCard(s, deck)
  say(s, { k: 'jailCard', who: me, deck, delta: -1 })
  p.jail = null
  say(s, { k: 'released', who: me, how: 'card' })
  return null
}

export function buy(s: State, me: string): string | null {
  const bad = turnGuard(s, me)
  if (bad) return bad
  const tile = s.offer
  const d = tile === null ? null : deedAt(tile)
  if (s.step !== 'decide' || tile === null || !d) return 'ماكو شي للشراء'
  if (P(s, me).cash < d.price) return 'ما عندك فلوس كافية'
  s.offer = null
  transfer(s, me, BANK, d.price, 'buy', tile)
  s.tiles[tile] = { owner: me, level: 0, mortgaged: false }
  P(s, me).stats.bought += 1
  say(s, { k: 'bought', who: me, tile, price: d.price })
  announceSets(s, me, [tile])
  s.step = s.again ? 'roll' : 'after'
  return null
}

export function end(s: State, me: string): string | null {
  const bad = turnGuard(s, me)
  if (bad) return bad
  if (s.step === 'decide') return 'قرّر على الطابو أول'
  if (s.step === 'roll') return 'بعد ما رميت'
  endTurn(s)
  return null
}

export function askRent(s: State, me: string): string | null {
  if (s.phase !== 'play') return 'مو هسه'
  if (s.rents.length === 0) return 'ماكو إيجار تطلبه'
  const mine = s.rents.filter((r) => r.owner === me)
  if (mine.length === 0) return 'هذا مو ملكك'
  // One ask collects every rent owed to them, in the order they fell due.
  s.rents = s.rents.filter((r) => r.owner !== me)
  for (const r of mine) {
    say(s, { k: 'rentAsked', tile: r.tile, owner: r.owner, payer: r.payer, amount: r.amount })
    charge(s, r.payer, r.owner, r.amount, 'rent', r.tile)
  }
  return null
}

