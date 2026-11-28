import { DEFAULT_OPTIONS, type MonopolyOptions, type RentView } from '../../../shared/protocol'
import { actionOf, refuse, type Ctx, type Engine, type Result, type Score } from '../../engine'
import { worth } from './assets'
import { nextWake, tidy, wakeUp } from './flow'
import { collect } from './money'
import { perform } from './moves'
import { active, blank, isBot, isOut, type State } from './rules'
import { promptOf, viewOf } from './view'

// طابو, run on the host's phone: the box's rules over plain data. `act` clones
// and moves; `tidy` then lets the money and the clocks run on; `wake` fires the
// clocks and plays the computer's next move.

export { isBot }
export { botMove } from './bot'
export type { State } from './rules'

const clone = (s: State): State => structuredClone(s)

function optionsOf(raw: unknown): Result<MonopolyOptions> {
  const o = (typeof raw === 'object' && raw !== null ? raw : {}) as Partial<Record<keyof MonopolyOptions, unknown>>
  const merged = { ...DEFAULT_OPTIONS, ...o }
  const { rent, limitMin, pot, goDouble, quickStart, bots } = merged
  if (rent !== 'ask' && rent !== 'auto') return refuse('إعدادات اللعبة مو صحيحة')
  if (limitMin !== 0 && limitMin !== 30 && limitMin !== 60 && limitMin !== 90) return refuse('إعدادات اللعبة مو صحيحة')
  if (typeof pot !== 'boolean' || typeof goDouble !== 'boolean' || typeof quickStart !== 'boolean') return refuse('إعدادات اللعبة مو صحيحة')
  if (typeof bots !== 'number' || !Number.isInteger(bots) || bots < 0 || bots > 7) return refuse('عدد لاعبي الكمبيوتر مو صحيح')
  return { rent, limitMin, pot, goDouble, quickStart, bots }
}

/** Worst to best: the out in the order they fell, then those still in by worth, the winner last. */
function ranking(s: State): string[] {
  const still = active(s).filter((id) => id !== s.winner).sort((a, b) => worth(s, a) - worth(s, b))
  return [...s.out, ...still, ...(s.winner ? [s.winner] : [])]
}

const scores = (s: State): Score[] =>
  ranking(s).flatMap((id, i) => (isBot(id) ? [] : [{ player: id, score: (i + 1) * 100_000 + Math.min(99_999, worth(s, id)) }]))

/** Who is here now: a phone gone gets a few seconds, then the brain plays it. */
function noteAway(s: State, ctx: Ctx): boolean {
  let changed = false
  for (const id of s.order) {
    if (isBot(id) || isOut(s, id)) continue
    if (ctx.connected.has(id)) {
      if (s.away[id] !== undefined) {
        s.away = Object.fromEntries(Object.entries(s.away).filter(([k]) => k !== id))
        changed = true
      }
    } else if (s.away[id] === undefined) {
      s.away[id] = ctx.now
      changed = true
    }
  }
  return changed
}

export const monopoly: Engine<State, MonopolyOptions> = {
  id: 'monopoly',

  scores,

  options: optionsOf,

  start(ctx, options) {
    const s = blank(options, ctx.ids, ctx.now)
    noteAway(s, ctx)
    tidy(s)
    return s
  },

  act(s, ctx, me, raw) {
    if (!s.p[me]) return refuse('دخلت بعد التوزيع: تفرّج هاللعبة')
    const t = clone(s)
    t.now = ctx.now
    const error = perform(t, me, actionOf(raw))
    if (error !== null) return refuse(error)
    tidy(t)
    return t
  },

  settle(s, ctx) {
    if (s.phase === 'over') return s
    const t = clone(s)
    t.now = ctx.now
    const changed = noteAway(t, ctx)
    const n = t.n
    collect(t)
    if (!changed && t.n === n && !(t.pendingMove && t.debts.length === 0)) return s
    tidy(t)
    return t
  },

  wakeAt: nextWake,

  wake(s, ctx) {
    if (s.phase === 'over') return s
    const t = clone(s)
    t.now = ctx.now
    return wakeUp(t)
  },

  view: (s, ctx, me) => ({ view: viewOf(s, ctx, me), yourTurn: promptOf(s, ctx, me) }),

  revive(saved) {
    // Before 2026-11-27 one rent could be open at a time, and the payer's own second roll closed it.
    const s = saved as State & { rent?: RentView | null }
    if (!Array.isArray(s.rents)) {
      s.rents = s.rent ? [s.rent] : []
      delete s.rent
    }
    return s
  },
}
