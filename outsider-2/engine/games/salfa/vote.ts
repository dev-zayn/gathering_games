import type { SkipWhy } from '../../../shared/protocol'
import { deal } from './deal'
import { arm, RUNOFF_MS, say, turnNow, VOTE_MS, type State } from './rules'

// The table moving on: a turn after the last, the vote and its count, the
// unmasking, the guess and the points.

export function openVote(s: State, among: readonly string[], runoff: boolean): void {
  s.phase = 'vote'
  s.votes = {}
  s.among = [...among]
  s.runoff = runoff
  say(s, { k: 'voteOpen', among: [...among], runoff })
  arm(s, `vote:${String(s.hand)}:${runoff ? 'runoff' : 'first'}`, runoff ? RUNOFF_MS : VOTE_MS)
}

/** The next question, or the vote after the last. */
export function nextTurn(s: State): void {
  s.t += 1
  s.step = s.options.mode === 'type' ? 'q' : 'talk'
  const turn = turnNow(s)
  if (!turn) {
    openVote(s, [], false)
    return
  }
  say(s, { k: 'turn', asker: turn[0], target: turn[1], i: s.t + 1, of: s.turns.length })
}

/** The questions begin: the first turn. */
export function startAsking(s: State): void {
  s.phase = 'ask'
  s.t = -1
  nextTurn(s)
}

/** The turn in hand goes by. */
export function skipTurn(s: State, who: string, why: SkipWhy): void {
  say(s, { k: 'skip', who, why })
  nextTurn(s)
}

/** Every vote counted: the one picked, a runoff between the tied, or no agreement. */
export function closeVote(s: State): void {
  // A vote cast stands, even if its phone has gone since.
  const votes = Object.entries(s.votes)
  s.tally = votes.map(([voter, target]) => [voter, target])
  say(s, { k: 'tally', votes: s.tally, runoff: s.runoff })
  const count = new Map<string, number>()
  for (const [, target] of votes) count.set(target, (count.get(target) ?? 0) + 1)
  const top = Math.max(0, ...count.values())
  const leaders = [...count.entries()].filter(([, c]) => c === top && top > 0).map(([id]) => id)
  if (leaders.length > 1 && !s.runoff) {
    say(s, { k: 'tie', among: leaders })
    openVote(s, leaders, true)
    return
  }
  const accused = leaders.length === 1 ? (leaders[0] ?? null) : null
  unmask(s, accused)
}

function unmask(s: State, accused: string | null): void {
  s.accused = accused
  s.caught = accused === s.outsider
  say(s, { k: 'accused', who: accused, caught: s.caught })
  s.unmasked = true
  say(s, { k: 'unmask', who: s.outsider })
  s.phase = 'guess'
  s.votes = {}
  say(s, { k: 'guessOpen', who: s.outsider })
}

/** The guess made (or not): the word for everyone, then the points. */
export function settleGuess(s: State, pick: string | null): void {
  const right = pick === s.secret.word
  s.guess = { pick, right }
  say(s, { k: 'guessed', who: s.outsider, pick, right, word: s.secret.word, meaning: s.secret.meaning })
  score(s)
}

/**
 * The hand's points: an insider whose last vote was for the one outside the
 * talk, 1; the one outside the talk, 2 for getting away, 1 for the word.
 */
function score(s: State): void {
  const gains: Record<string, number> = Object.fromEntries(s.ids.map((id) => [id, 0]))
  const stats = s.stats
  for (const [voter, target] of s.tally ?? []) {
    if (voter === s.outsider) continue
    const st = stats[voter]
    if (target === s.outsider) {
      gains[voter] = (gains[voter] ?? 0) + 1
      if (st) st.sharp += 1
    } else {
      const framed = stats[target]
      if (framed) framed.framed += 1
    }
  }
  const out = stats[s.outsider]
  if (out) out.outside += 1
  let theirs = 0
  if (!s.caught) {
    theirs += 2
    if (out) out.escaped += 1
  }
  if (s.guess?.right) {
    theirs += 1
    if (out) out.guessed += 1
  }
  gains[s.outsider] = theirs
  for (const [id, g] of Object.entries(gains)) s.scores[id] = (s.scores[id] ?? 0) + g
  s.gains = gains
  s.phase = 'result'
  say(s, { k: 'points', gains })
}

/** The one outside the talk left: the hand stops without points. */
export function voidHand(s: State): void {
  s.phase = 'result'
  s.gains = null
  s.votes = {}
  s.tally = null
  s.runoff = false
  say(s, { k: 'void', who: s.outsider })
}

/** On from the hand's result: the next hand, or the end. */
export function nextHand(s: State, here: readonly string[]): void {
  deal(s, here)
}
