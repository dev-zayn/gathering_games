// The table as a phone is showing it. A view is the truth now; the screen is
// behind it while the theatre plays, so the director keeps a `Shown` and moves
// it one event at a time. A test replays every game's events over this and
// demands the truth at the end: an event missing from the log is a bug.

import type { AskMode, Phase, SalfaEvent, SalfaView } from './protocol'

export interface Shown {
  mode: AskMode
  phase: Phase
  hand: number
  category: string
  /** Dealt into this hand, in the order of play. */
  ids: string[]
  seen: Record<string, boolean>
  turn: { asker: string; target: string; step: 'talk' | 'q' | 'a' } | null
  /** Thread lines on screen: questions, and answers. */
  questions: number
  answers: number
  voted: Record<string, boolean>
  /** Fingers pointed at each seat in the last vote closed. */
  pointed: Record<string, number>
  runoff: boolean
  accused: string | null
  outsider: string | null
  /** The word, once guessed. */
  word: string | null
  /** The dealt players' scores (a phone may hold more: those who have left keep theirs). */
  scores: Record<string, number>
}

/** Plain data compared, a record's keys in any order. */
function same(a: unknown, b: unknown): boolean {
  if (a === b) return true
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  const ka = Object.keys(a)
  const kb = Object.keys(b)
  if (ka.length !== kb.length) return false
  return ka.every((k) => same((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]))
}

/** The screen shows the truth: every field the same, the scores of those dealt in. */
export function sameShown(a: Shown, truth: Shown): boolean {
  const { scores: sa, ...ra } = a
  const { scores: sb, ...rb } = truth
  return same(ra, rb) && Object.entries(sb).every(([id, n]) => sa[id] === n)
}

export function shownOf(v: SalfaView): Shown {
  const s: Shown = {
    mode: v.options.mode,
    phase: v.phase,
    hand: v.hand,
    category: v.category,
    ids: v.players.filter((p) => p.dealt).map((p) => p.id),
    seen: {},
    turn: v.turn ? { asker: v.turn.asker, target: v.turn.target, step: v.turn.step } : null,
    questions: v.thread.length,
    answers: v.thread.filter((t) => t.a !== null).length,
    voted: {},
    pointed: {},
    runoff: v.runoff,
    accused: v.accused,
    outsider: v.outsider,
    word: v.word,
    scores: {},
  }
  for (const p of v.players) {
    if (!p.dealt) continue
    if (p.seen) s.seen[p.id] = true
    if (p.voted) s.voted[p.id] = true
    s.scores[p.id] = p.score
  }
  for (const [, target] of v.votes ?? []) s.pointed[target] = (s.pointed[target] ?? 0) + 1
  return s
}

/** Moves a `Shown` over one event, in place. */
export function applyEvent(s: Shown, e: SalfaEvent): void {
  switch (e.k) {
    case 'hand':
      s.phase = 'deal'
      s.hand = e.hand
      s.category = e.category
      s.ids = [...e.ids]
      s.seen = {}
      s.turn = null
      s.questions = 0
      s.answers = 0
      s.voted = {}
      s.pointed = {}
      s.runoff = false
      s.accused = null
      s.outsider = null
      s.word = null
      for (const id of e.ids) s.scores[id] ??= 0
      return
    case 'seen':
      s.seen[e.who] = true
      return
    case 'turn':
      s.phase = 'ask'
      s.turn = { asker: e.asker, target: e.target, step: s.mode === 'type' ? 'q' : 'talk' }
      return
    case 'asked':
    case 'skip':
      return
    case 'q':
      s.questions = e.line + 1
      if (s.turn) s.turn = { ...s.turn, step: 'a' }
      return
    case 'a':
      s.answers += 1
      return
    case 'voteOpen':
      s.phase = 'vote'
      s.turn = null
      s.voted = {}
      s.pointed = {}
      s.runoff = e.runoff
      return
    case 'voted':
      s.voted[e.who] = true
      return
    case 'tally':
      s.pointed = {}
      for (const [, target] of e.votes) s.pointed[target] = (s.pointed[target] ?? 0) + 1
      return
    case 'tie':
      return
    case 'accused':
      s.accused = e.who
      s.runoff = false
      return
    case 'unmask':
      s.outsider = e.who
      return
    case 'guessOpen':
      s.phase = 'guess'
      return
    case 'guessed':
      s.word = e.word
      return
    case 'points':
      s.phase = 'result'
      for (const [id, g] of Object.entries(e.gains)) s.scores[id] = (s.scores[id] ?? 0) + g
      return
    case 'void':
      s.phase = 'result'
      s.turn = null
      s.voted = {}
      s.pointed = {}
      s.runoff = false
      return
    case 'over':
      s.phase = 'over'
      s.turn = null
      return
  }
}
