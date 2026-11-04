import { MUST_COUP, cardOf } from '../../../shared/data/court'
import { ACTION_NAMES, ROLE_NAMES } from '../../../shared/data/names'
import { COUP_WINS, type CoupOptions, type CoupView } from '../../../shared/protocol'
import { randomInt } from '../../../shared/random'
import { actionOf, nameOf, refuse, type Engine, type Score } from '../../engine'
import { nextGame } from './flow'
import { announce, block, challenge, closeIfDone, decide, keep, lose, pass, show, timedOut } from './moves'
import { AWAY_MS, blank, blockRoles, current, deal, isAlive, mayChallenge, placeOf, waitingOn, type State } from './rules'
import { lineFor } from './words'

// انقلاب, run on the host's phone: the box's rules (rules.ts, flow.ts,
// moves.ts), each phone sent its own two cards and nobody else's. With
// more than one game to win, the games follow one another in the round.

const clone = (s: State): State => structuredClone(s)

/** Games won count most; the last game's finish breaks a tie. */
const scores = (s: State): Score[] => s.ids.map((id) => ({ player: id, score: (s.wins[id] ?? 0) * 100 + placeOf(s, id) }))

/** Who the decision now waits on, if it is one player's. */
function decider(s: State): string | null {
  switch (s.phase) {
    case 'turn':
    case 'exchange':
      return current(s)
    case 'lose':
      return s.losses[0]?.who ?? null
    case 'examine':
      return s.examine?.shown === null ? s.examine.of : current(s)
    default:
      return null
  }
}

/** The turn alert's words: only for what waits on this phone alone, or lands on it. */
function prompt(s: State, me: string, name: (id: string) => string): string | null {
  const c = s.claim
  switch (s.phase) {
    case 'turn':
      if (current(s) !== me) return null
      return (s.coins[me] ?? 0) >= MUST_COUP ? 'عندك 10 عملات: لازم انقلاب!' : 'دورك! شنو تسوّي؟'
    case 'respond':
      return c?.target === me && waitingOn(s).includes(me) ? `${name(c.actor)}: ${ACTION_NAMES[c.action]} عليك!` : null
    case 'blocked':
      return c?.actor === me && c.block && waitingOn(s).includes(me) ? `${name(c.block.by)} يصدّك بـ${ROLE_NAMES[c.block.role]}!` : null
    case 'lose':
      return s.losses[0]?.who === me ? 'اختار ورقة تخسرها' : null
    case 'exchange':
      return current(s) === me ? 'اختار الورق اللي يبقى وياك' : null
    case 'examine':
      if (s.examine?.shown === null) return s.examine.of === me ? `${name(current(s))} يريد يشوف ورقة من ورقك` : null
      return current(s) === me ? 'شوف الورقة وقرّر' : null
    default:
      return null
  }
}

export const coup: Engine<State, CoupOptions> = {
  id: 'coup',

  scores,

  options(raw) {
    const o = (typeof raw === 'object' && raw !== null ? raw : {}) as Partial<Record<keyof CoupOptions, unknown>>
    const wins = COUP_WINS.find((w) => w === o.wins)
    const fifth = o.fifth === 'ambassador' || o.fifth === 'inquisitor' ? o.fifth : null
    if (wins === undefined || !fifth) return refuse('إعدادات اللعبة مو صحيحة')
    return { wins, fifth }
  },

  start(ctx, options) {
    const s = blank(options, ctx.ids)
    deal(s, ctx.now, randomInt(s.ids.length))
    return s
  },

  act(s, ctx, me, raw) {
    if (!s.ids.includes(me)) return refuse('دخلت بعد التوزيع: تفرّج هاللعبة')
    const a = actionOf(raw)
    if (a.type === 'next') {
      // The host deals the next game before its countdown runs out.
      if (me !== ctx.hostId) return refuse('بس صاحب الغرفة يوزّع')
      if (s.phase !== 'between') return s
      const t = clone(s)
      nextGame(t, ctx.now)
      return t
    }
    if (!isAlive(s, me)) return refuse('انطردت من هاللعبة: تفرّج لين تخلص')
    const t = clone(s)
    switch (a.type) {
      case 'declare':
        return announce(t, me, a, ctx.now)
      case 'challenge':
        return challenge(t, me, ctx.now)
      case 'block':
        return block(t, me, a.role, ctx.now)
      case 'pass':
        return pass(t, me, ctx.now)
      case 'lose':
        return lose(t, me, a.card, ctx.now)
      case 'keep':
        return keep(t, me, a.cards, ctx.now)
      case 'show':
        return show(t, me, a.card, ctx.now)
      case 'decide':
        return decide(t, me, a.force === true, ctx.now)
      default:
        return refuse('حركة مو معروفة')
    }
  },

  settle(s, ctx) {
    let t = s
    // A window shuts once everyone here who may answer it has let it go: a phone gone never holds it open.
    const here = waitingOn(t).filter((id) => ctx.connected.has(id))
    if ((t.phase === 'respond' || t.phase === 'blocked') && here.length === 0) {
      t = clone(t)
      closeIfDone(t, ctx.now, here)
    }
    // A decision waiting on a phone that is gone gets a few seconds, not the whole of it.
    const who = decider(t)
    if (who && !ctx.connected.has(who) && t.until > ctx.now + AWAY_MS) t = { ...t, until: ctx.now + AWAY_MS }
    return t
  },

  wakeAt: (s) => (s.phase === 'over' ? null : s.until),

  wake(s, ctx) {
    if (s.phase === 'over' || ctx.now < s.until) return s
    const t = clone(s)
    timedOut(t, ctx.now)
    return t
  },

  view(s, ctx, me) {
    const name = (id: string) => nameOf(ctx, id)
    const c = s.claim
    const waiting = waitingOn(s)
    const hand = s.hands[me] ?? []
    const ex = s.examine
    const actor = current(s)
    const view: CoupView = {
      game: 'coup',
      options: s.options,
      phase: s.phase,
      dealt: s.ids.includes(me),
      seats: s.ids.map((id) => ({
        id,
        name: name(id),
        connected: ctx.connected.has(id),
        you: id === me,
        coins: s.coins[id] ?? 0,
        hidden: s.hands[id]?.length ?? 0,
        lost: (s.lost[id] ?? []).map((card) => cardOf(card).role),
        out: !isAlive(s, id),
        wins: s.wins[id] ?? 0,
      })),
      hand: hand.map(cardOf),
      court: s.court.length,
      turn: actor,
      until: s.until,
      claim: c && {
        actor: c.actor,
        action: c.action,
        target: c.target,
        role: c.role,
        proven: c.proven,
        block: c.block,
        passed: [...c.passed],
        waiting,
      },
      mustCoup: s.phase === 'turn' && actor === me && (s.coins[me] ?? 0) >= MUST_COUP,
      canChallenge: mayChallenge(s, me),
      canBlock: blockRoles(s, me),
      canPass: waiting.includes(me),
      losing: s.phase === 'lose' ? (s.losses[0] ?? null) : null,
      exchange: s.phase === 'exchange' && actor === me ? { cards: [...hand, ...s.drawn].map(cardOf), keep: hand.length } : null,
      examine:
        s.phase === 'examine' && ex
          ? { by: actor, of: ex.of, shown: ex.shown !== null, card: actor === me && ex.shown !== null ? cardOf(ex.shown) : null }
          : null,
      log: s.log.map((e) => lineFor(e, me, name)),
      gameNo: s.gameNo,
      winner: s.winner,
      champion: s.champion,
    }
    return { view, yourTurn: prompt(s, me, name) }
  },
}
