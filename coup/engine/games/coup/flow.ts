import { exchangeDraw } from '../../../shared/data/court'
import type { CoupAction } from '../../../shared/protocol'
import {
  BETWEEN_MS,
  EXAMINE_MS,
  EXCHANGE_MS,
  LOSE_MS,
  RESPOND_MS,
  TURN_MS,
  alive,
  current,
  deal,
  drawCard,
  isAlive,
  reveal,
  say,
  waitingOn,
  type State,
} from './rules'

// How a turn runs on once a move is in: the cards owed are given up, then
// the action lands (or is stopped), then the next player still in moves.
// Each function changes the state it is handed (already a clone).

/** Coins from the treasury. */
export function gain(s: State, to: string, amount: number, action: CoupAction): void {
  s.coins[to] = (s.coins[to] ?? 0) + amount
  say(s, { k: 'coins', to, from: null, amount, action })
}

/** The next player still in moves. */
export function endTurn(s: State, now: number): void {
  s.claim = null
  s.drawn = []
  s.examine = null
  s.losses = []
  s.after = 'end'
  const n = s.ids.length
  for (let step = 1; step <= n; step++) {
    const seat = (s.turn + step) % n
    if (isAlive(s, s.ids[seat] ?? '')) {
      s.turn = seat
      break
    }
  }
  s.phase = 'turn'
  s.until = now + TURN_MS
}

/** One player left: the game is theirs, and the round too once they have won enough. */
function finish(s: State, now: number): void {
  const winner = alive(s)[0] ?? current(s)
  s.claim = null
  s.losses = []
  s.drawn = []
  s.examine = null
  s.winner = winner
  s.wins[winner] = (s.wins[winner] ?? 0) + 1
  const champion = (s.wins[winner] ?? 0) >= s.options.wins
  if (champion) s.champion = winner
  say(s, { k: 'win', who: winner, champion })
  s.phase = champion ? 'over' : 'between'
  s.until = champion ? 0 : now + BETWEEN_MS
}

/** The next game of the round: the last one's winner starts (the box's rule). */
export function nextGame(s: State, now: number): void {
  if (s.phase !== 'between') return
  deal(s, now, Math.max(0, s.ids.indexOf(s.winner ?? '')))
}

/**
 * Takes the cards owed, one by one: a player with one card left loses it
 * at once, one with two picks (phase `lose`). Then whatever was waiting.
 */
export function drain(s: State, now: number): void {
  while (s.losses.length > 0) {
    const owed = s.losses[0]
    const hand = owed ? (s.hands[owed.who] ?? []) : []
    const only = hand[0]
    if (!owed || only === undefined) {
      s.losses.shift()
      continue
    }
    if (hand.length === 1) {
      reveal(s, owed.who, only, owed.why)
      s.losses.shift()
      continue
    }
    s.phase = 'lose'
    s.until = now + LOSE_MS
    return
  }
  if (alive(s).length <= 1) {
    finish(s, now)
    return
  }
  const step = s.after
  s.after = 'end'
  if (step === 'resolve') resolve(s, now)
  else if (step === 'reopen') reopen(s, now)
  else if (step === 'stands') stands(s, now)
  else endTurn(s, now)
}

/** A challenge on the claim lost: the claim stands, and its target may still block it. */
function reopen(s: State, now: number): void {
  s.phase = 'respond'
  s.until = now + RESPOND_MS
  if (waitingOn(s).length === 0) resolve(s, now)
}

/** The block held: the action is stopped, its cost stays spent. */
export function stands(s: State, now: number): void {
  const c = s.claim
  if (c?.block) say(s, { k: 'stopped', by: c.block.by, of: c.actor, action: c.action })
  endTurn(s, now)
}

/** Nobody stopped it: the action lands. */
export function resolve(s: State, now: number): void {
  const c = s.claim
  if (!c || !isAlive(s, c.actor)) {
    endTurn(s, now)
    return
  }
  const target = c.target ?? ''
  switch (c.action) {
    case 'income':
      gain(s, c.actor, 1, 'income')
      break
    case 'aid':
      gain(s, c.actor, 2, 'aid')
      break
    case 'tax':
      gain(s, c.actor, 3, 'tax')
      break
    case 'steal': {
      const amount = Math.min(2, s.coins[target] ?? 0)
      if (amount > 0) {
        s.coins[target] = (s.coins[target] ?? 0) - amount
        s.coins[c.actor] = (s.coins[c.actor] ?? 0) + amount
        say(s, { k: 'coins', to: c.actor, from: target, amount, action: 'steal' })
      }
      break
    }
    case 'coup':
    case 'assassinate':
      if (!isAlive(s, target)) break
      s.losses.push({ who: target, why: c.action })
      s.after = 'end'
      drain(s, now)
      return
    case 'exchange': {
      const n = Math.min(exchangeDraw(s.options.fifth), s.court.length)
      s.drawn = Array.from({ length: n }, () => drawCard(s))
      s.phase = 'exchange'
      s.until = now + EXCHANGE_MS
      return
    }
    case 'examine': {
      if (!isAlive(s, target)) break
      const hand = s.hands[target] ?? []
      // One card left: there is nothing to choose, it is the one shown.
      s.examine = { of: target, shown: hand.length === 1 ? (hand[0] ?? null) : null }
      s.phase = 'examine'
      s.until = now + EXAMINE_MS
      return
    }
  }
  endTurn(s, now)
}
