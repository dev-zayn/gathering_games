import { ACTIONS, MUST_COUP, actionsIn } from '../../../shared/data/court'
import { coinsWords } from '../../../shared/data/names'
import { COUP_ACTIONS, COUP_ROLES } from '../../../shared/protocol'
import { pick, shuffle } from '../../../shared/random'
import { refuse, type Result } from '../../engine'
import { drain, endTurn, nextGame, resolve, stands } from './flow'
import {
  EXAMINE_MS,
  RESPOND_MS,
  alive,
  blockRoles,
  current,
  drawCard,
  holds,
  isAlive,
  mayChallenge,
  prove,
  reveal,
  say,
  waitingOn,
  type State,
} from './rules'

// One function a move. Each is handed a clone of the state (index.ts) and
// returns it changed, or an Arabic refusal for the phone that sent it.

const NOT_NOW = 'مو وقتها هسه'

/** The player to move picks an action (and a target): paid up front, then the others have their say. */
export function announce(s: State, me: string, a: Record<string, unknown>, now: number): Result<State> {
  if (s.phase !== 'turn') return refuse(NOT_NOW)
  if (current(s) !== me) return refuse('مو دورك')
  const action = COUP_ACTIONS.find((x) => x === a.action)
  if (!action || !actionsIn(s.options.fifth).includes(action)) return refuse('حركة مو معروفة')
  const rule = ACTIONS[action]
  const target = rule.targeted ? (typeof a.target === 'string' ? a.target : '') : null
  if (target !== null && (target === me || !isAlive(s, target))) return refuse('اختار لاعب بعده باللعبة')
  const coins = s.coins[me] ?? 0
  if (coins >= MUST_COUP && action !== 'coup') return refuse('عندك 10 عملات أو أكثر: لازم تسوّي انقلاب')
  if (coins < rule.cost) return refuse(`تحتاج ${coinsWords(rule.cost)}`)
  if (action === 'steal' && (s.coins[target ?? ''] ?? 0) === 0) return refuse('ما عنده ولا عملة تنسرق')

  const role = rule.role(s.options.fifth)
  s.coins[me] = coins - rule.cost
  s.claim = { actor: me, action, target, role, paid: rule.cost, proven: false, block: null, passed: [] }
  // Income says itself in the coins it takes.
  if (action !== 'income') say(s, { k: 'declare', by: me, action, target, role, paid: rule.cost })
  // Income and a coup can be neither challenged nor blocked.
  if (action === 'income' || action === 'coup') {
    resolve(s, now)
    return s
  }
  s.phase = 'respond'
  s.until = now + RESPOND_MS
  return s
}

/**
 * «ما أصدّگ!»: the claim in the air (the action's, or the block's) is
 * called a lie. The one challenged shows the card if they have it (and
 * draws another for it) and the challenger loses an influence; if not,
 * they lose one and their move fails.
 */
export function challenge(s: State, me: string, now: number): Result<State> {
  const c = s.claim
  if (!c || !mayChallenge(s, me)) return refuse('ما تگدر تتحدّى هسه')
  if (s.phase === 'respond' && c.role) {
    const truthful = holds(s, c.actor, c.role)
    say(s, { k: 'challenge', by: me, of: c.actor, role: c.role, truthful })
    if (truthful) {
      prove(s, c.actor, c.role)
      c.proven = true
      s.losses.push({ who: me, why: 'challenge' })
      s.after = 'reopen'
    } else {
      // A failed action's cost comes back.
      if (c.paid > 0) {
        s.coins[c.actor] = (s.coins[c.actor] ?? 0) + c.paid
        say(s, { k: 'refund', to: c.actor, amount: c.paid })
        c.paid = 0
      }
      s.losses.push({ who: c.actor, why: 'caught' })
      s.after = 'end'
    }
  } else if (s.phase === 'blocked' && c.block) {
    const { by, role } = c.block
    const truthful = holds(s, by, role)
    say(s, { k: 'challenge', by: me, of: by, role, truthful })
    if (truthful) {
      prove(s, by, role)
      s.losses.push({ who: me, why: 'challenge' })
      s.after = 'stands'
    } else {
      s.losses.push({ who: by, why: 'caught' })
      s.after = 'resolve'
    }
  } else {
    return refuse('ما تگدر تتحدّى هسه')
  }
  drain(s, now)
  return s
}

/** «أصدّه»: a character claimed to stop the action; the others may challenge that. */
export function block(s: State, me: string, raw: unknown, now: number): Result<State> {
  const c = s.claim
  const role = COUP_ROLES.find((r) => r === raw)
  if (!c || !role || !blockRoles(s, me).includes(role)) return refuse('ما تگدر تصدّه هسه')
  c.block = { by: me, role }
  c.passed = []
  s.phase = 'blocked'
  s.until = now + RESPOND_MS
  say(s, { k: 'block', by: me, of: c.actor, role, action: c.action })
  return s
}

/** «خلّيه يمرّ»: no challenge, no block. The window shuts once nobody is left to answer it. */
export function pass(s: State, me: string, now: number): Result<State> {
  const c = s.claim
  if (!c || !waitingOn(s).includes(me)) return refuse(NOT_NOW)
  c.passed.push(me)
  closeIfDone(s, now, waitingOn(s))
  return s
}

/** Shuts the window when nobody in `waiting` is left: the action lands, or the block holds. */
export function closeIfDone(s: State, now: number, waiting: readonly string[]): void {
  if (waiting.length > 0) return
  if (s.phase === 'respond') resolve(s, now)
  else if (s.phase === 'blocked') stands(s, now)
}

/** The card given up for an influence lost. */
export function lose(s: State, me: string, raw: unknown, now: number): Result<State> {
  const owed = s.losses[0]
  if (s.phase !== 'lose' || owed?.who !== me) return refuse(NOT_NOW)
  const card = typeof raw === 'number' ? raw : -1
  if (!(s.hands[me] ?? []).includes(card)) return refuse('هاي مو ورقتك')
  reveal(s, me, card, owed.why)
  s.losses.shift()
  drain(s, now)
  return s
}

/** An exchange's end: the cards kept (as many as the hand held), the rest back to the court. */
export function keep(s: State, me: string, raw: unknown, now: number): Result<State> {
  if (s.phase !== 'exchange' || current(s) !== me) return refuse(NOT_NOW)
  const hand = s.hands[me] ?? []
  const pool = [...hand, ...s.drawn]
  const kept = Array.isArray(raw) ? raw.filter((c): c is number => typeof c === 'number') : []
  const distinct = new Set(kept)
  if (kept.length !== hand.length || distinct.size !== kept.length || kept.some((c) => !pool.includes(c))) {
    return refuse(`اختار ${hand.length === 1 ? 'ورقة وحدة' : 'ورقتين'}`)
  }
  s.hands[me] = kept
  s.court = shuffle([...s.court, ...pool.filter((c) => !distinct.has(c))])
  say(s, { k: 'exchange', by: me, drew: s.drawn.length })
  endTurn(s, now)
  return s
}

/** The examined player picks the card the Inquisitor sees. */
export function show(s: State, me: string, raw: unknown, now: number): Result<State> {
  const ex = s.examine
  if (s.phase !== 'examine' || ex?.of !== me || ex.shown !== null) return refuse(NOT_NOW)
  const card = typeof raw === 'number' ? raw : -1
  if (!(s.hands[me] ?? []).includes(card)) return refuse('هاي مو ورقتك')
  ex.shown = card
  s.until = now + EXAMINE_MS
  return s
}

/** The Inquisitor's ruling on the card seen: it stays, or it goes back to the court for another. */
export function decide(s: State, me: string, force: boolean, now: number): Result<State> {
  const ex = s.examine
  if (s.phase !== 'examine' || current(s) !== me || ex?.shown == null) return refuse(NOT_NOW)
  if (force) {
    const hand = s.hands[ex.of] ?? []
    const at = hand.indexOf(ex.shown)
    if (at >= 0) {
      hand.splice(at, 1)
      s.court = shuffle([...s.court, ex.shown])
      hand.push(drawCard(s))
    }
  }
  say(s, { k: 'examine', by: me, of: ex.of, forced: force })
  endTurn(s, now)
  return s
}

/** The clock ran out on a decision: the quiet choice is made for the player. */
export function timedOut(s: State, now: number): void {
  switch (s.phase) {
    case 'turn': {
      const me = current(s)
      say(s, { k: 'timeout', who: me })
      // Ten coins or more must coup: at someone, anyone.
      const forced = (s.coins[me] ?? 0) >= MUST_COUP
      const rivals = alive(s).filter((id) => id !== me)
      const move = forced && rivals.length > 0 ? { action: 'coup', target: pick(rivals) } : { action: 'income' }
      announce(s, me, move, now)
      return
    }
    case 'respond':
      resolve(s, now)
      return
    case 'blocked':
      stands(s, now)
      return
    case 'lose': {
      const owed = s.losses[0]
      const card = owed ? s.hands[owed.who]?.[0] : undefined
      if (!owed || card === undefined) {
        drain(s, now)
        return
      }
      say(s, { k: 'timeout', who: owed.who })
      lose(s, owed.who, card, now)
      return
    }
    case 'exchange': {
      const me = current(s)
      say(s, { k: 'timeout', who: me })
      keep(s, me, [...(s.hands[me] ?? [])], now)
      return
    }
    case 'examine': {
      const ex = s.examine
      if (!ex) {
        endTurn(s, now)
        return
      }
      if (ex.shown === null) {
        say(s, { k: 'timeout', who: ex.of })
        show(s, ex.of, s.hands[ex.of]?.[0], now)
        return
      }
      decide(s, current(s), false, now)
      return
    }
    case 'between':
      nextGame(s, now)
      return
    case 'over':
      return
  }
}
