import { deal } from './deal'
import {
  A_MS,
  arm,
  AWAY_MS,
  disarm,
  gone,
  GUESS_MS,
  present,
  Q_MS,
  RESULT_MS,
  RUNOFF_MS,
  SEE_MS,
  TALK_MS,
  VOID_MS,
  VOTE_MS,
  waitingOn,
  type State,
} from './rules'
import { closeVote, settleGuess, skipTurn, startAsking, voidHand } from './vote'

// The table running on by itself: a phase that has all it waits for moves on,
// a phone gone too long is passed over, and each wait gets its clock. `tidy`
// runs after every move and every change of who is here; `wakeUp` when the
// clock the host's page set goes off.

/** Dealt and here, still to do what the phase waits on. */
const owing = (s: State, done: (id: string) => boolean): string[] => s.ids.filter((id) => present(s, id) && !done(id))

/** Moves on as far as the table can without anyone, then arms the clock of the wait it stops at. */
export function tidy(s: State): void {
  for (let guard = 0; guard < 64; guard++) {
    if (!step(s)) break
  }
  armFor(s)
}

/** One move on, if there is one to make now. */
function step(s: State): boolean {
  if (s.phase === 'over' || s.phase === 'result') return false
  // The one outside the talk gone too long, before the word is out: the hand can't go on.
  if (s.phase !== 'guess' && gone(s, s.outsider, VOID_MS)) {
    voidHand(s)
    return true
  }
  switch (s.phase) {
    case 'deal':
      if (owing(s, (id) => s.seen.includes(id)).length > 0) return false
      startAsking(s)
      return true
    case 'ask': {
      const who = waitingOn(s)
      if (who === null) return false
      // The one asked must be here too: a question to an empty cushion goes by.
      const turn = s.turns[s.t]
      const blocker = [who, ...(turn ?? [])].find((id) => !s.ids.includes(id) || gone(s, id, AWAY_MS))
      if (blocker === undefined) return false
      skipTurn(s, blocker, 'away')
      return true
    }
    case 'vote':
      if (owing(s, (id) => id in s.votes || !canVoteAny(s, id)).length > 0) return false
      closeVote(s)
      return true
    case 'guess':
      return false
  }
}

/** A player with nobody to vote for (a runoff between two, one of them this player, has the other). */
const canVoteAny = (s: State, id: string): boolean => candidates(s, id).length > 0

/** Who this player may vote for in the open vote. */
export function candidates(s: State, id: string): string[] {
  const pool = s.among.length > 0 ? s.among : s.ids
  return pool.filter((p) => p !== id && s.ids.includes(p))
}

function armFor(s: State): void {
  const h = String(s.hand)
  switch (s.phase) {
    case 'deal':
      arm(s, `see:${h}`, SEE_MS)
      return
    case 'ask':
      arm(s, `ask:${h}:${String(s.t)}:${s.step}`, s.step === 'talk' ? TALK_MS : s.step === 'q' ? Q_MS : A_MS)
      return
    case 'vote':
      // The same key `openVote` armed: this only re-arms a wait that lost its clock.
      arm(s, `vote:${h}:${s.runoff ? 'runoff' : 'first'}`, s.runoff ? RUNOFF_MS : VOTE_MS)
      return
    case 'guess':
      arm(s, `guess:${h}`, GUESS_MS)
      return
    case 'result':
      arm(s, `result:${h}`, RESULT_MS)
      return
    case 'over':
      disarm(s)
      return
  }
}

/** When the host's page must look at the table again: the clock, or the first phone that will have been gone too long. */
export function nextWake(s: State): number | null {
  if (s.phase === 'over') return null
  const times = [s.until > 0 ? s.until : Infinity]
  for (const [id, since] of Object.entries(s.away)) {
    if (!s.ids.includes(id)) continue
    times.push(since + AWAY_MS)
    if (id === s.outsider) times.push(since + VOID_MS)
  }
  const at = Math.min(...times.filter((t) => t > s.now - 1))
  return Number.isFinite(at) ? at : null
}

/** The clock went off: whatever the table waited on is past. */
export function wakeUp(s: State, here: readonly string[]): State {
  if (s.until > 0 && s.now >= s.until) {
    switch (s.phase) {
      case 'deal':
        startAsking(s)
        break
      case 'ask': {
        const who = waitingOn(s)
        if (who !== null) skipTurn(s, who, 'time')
        break
      }
      case 'vote':
        closeVote(s)
        break
      case 'guess':
        settleGuess(s, null)
        break
      case 'result':
        deal(s, here)
        break
      case 'over':
        break
    }
  }
  tidy(s)
  return s
}
