import type { Card, Can, PlayerView, SalfaView } from '../../../shared/protocol'
import { nameOf, type Ctx } from '../../engine'
import { candidates } from './flow'
import { dealt, ringSize, turnNow, VIEW_LOG, type State } from './rules'

// Each phone's view: what everyone may know, and this phone's own card. The
// word reaches an insider's phone in `card` only, and everyone's once guessed.

function cardOf(s: State, me: string): Card | null {
  if (!dealt(s, me) || s.phase === 'over') return null
  if (me === s.outsider) return { outside: true }
  return { outside: false, word: s.secret.word, meaning: s.secret.meaning }
}

function canOf(s: State, me: string, isHost: boolean): Can {
  const turn = turnNow(s)
  const inHand = dealt(s, me)
  const voteFor = s.phase === 'vote' && inHand ? candidates(s, me) : []
  return {
    see: s.phase === 'deal' && inHand && !s.seen.includes(me),
    asked: !!turn && s.step === 'talk' && (turn[0] === me || isHost),
    question: !!turn && s.step === 'q' && turn[0] === me,
    answer: !!turn && s.step === 'a' && turn[1] === me,
    skip: !!turn && isHost,
    callVote: s.phase === 'ask' && isHost && s.t >= ringSize(s),
    vote: voteFor.length > 0,
    voteFor,
    guess: s.phase === 'guess' && me === s.outsider,
    next: s.phase === 'result' && isHost,
  }
}

function playersOf(s: State, ctx: Ctx, me: string): PlayerView[] {
  // This hand's seats in the order of play, then whoever is here but not dealt in.
  const order = [...s.ids, ...ctx.ids.filter((id) => !s.ids.includes(id))]
  return order.map((id) => ({
    id,
    name: nameOf(ctx, id),
    look: s.looks[id] ?? 0,
    connected: ctx.connected.has(id),
    you: id === me,
    dealt: dealt(s, id),
    seen: s.seen.includes(id),
    voted: s.phase === 'vote' ? id in s.votes : s.tally?.some(([v]) => v === id) === true,
    score: s.scores[id] ?? 0,
  }))
}

export function viewOf(s: State, ctx: Ctx, me: string): SalfaView {
  const turn = turnNow(s)
  const told = s.guess !== null
  return {
    game: 'salfa',
    options: { mode: s.options.mode, rings: s.options.rings },
    phase: s.phase,
    hand: s.hand,
    hands: s.hands,
    category: s.category,
    card: cardOf(s, me),
    players: playersOf(s, ctx, me),
    turn: turn ? { asker: turn[0], target: turn[1], i: s.t + 1, of: s.turns.length, step: s.step } : null,
    thread: s.thread,
    among: s.phase === 'vote' ? s.among : [],
    runoff: s.phase === 'vote' && s.runoff,
    votes: s.phase === 'vote' ? null : s.tally,
    accused: s.accused,
    caught: s.caught,
    outsider: s.unmasked ? s.outsider : null,
    choices: s.phase === 'guess' || s.phase === 'result' ? s.choices : [],
    guess: s.guess,
    word: told ? s.secret.word : null,
    meaning: told ? s.secret.meaning : null,
    gains: s.gains,
    until: s.until,
    busyUntil: s.busyUntil,
    log: s.log.slice(-VIEW_LOG),
    can: canOf(s, me, me === ctx.hostId),
    stats: s.phase === 'over' ? s.stats : null,
  }
}

/** What this phone is waited on for, in a few words: the turn alert's line. */
export function promptOf(s: State, ctx: Ctx, me: string): string | null {
  const turn = turnNow(s)
  switch (s.phase) {
    case 'deal':
      return dealt(s, me) && !s.seen.includes(me) ? 'شوف ورقتك بالسر' : null
    case 'ask':
      if (!turn) return null
      if (s.step === 'talk' && turn[0] === me) return `دورك: اسأل ${nameOf(ctx, turn[1])}`
      if (s.step === 'q' && turn[0] === me) return `دورك: اكتب سؤالك لـ${nameOf(ctx, turn[1])}`
      if (s.step === 'a' && turn[1] === me) return `${nameOf(ctx, turn[0])} سألك، جاوبه`
      if (s.step === 'talk' && turn[1] === me) return `${nameOf(ctx, turn[0])} راح يسألك`
      return null
    case 'vote':
      if (!dealt(s, me) || me in s.votes || candidates(s, me).length === 0) return null
      return s.runoff ? 'تعادل! صوّت مرة ثانية' : 'صوّت: منو برا السالفة؟'
    case 'guess':
      if (me !== s.outsider) return null
      return s.caught ? 'انكشفت! آخر فرصة: احزر السالفة' : 'فلتت منهم! احزر السالفة'
    default:
      return null
  }
}
