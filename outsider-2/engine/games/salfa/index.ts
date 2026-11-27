import { CATEGORIES } from '../../../shared/data/categories'
import { DEFAULT_OPTIONS, type SalfaOptions } from '../../../shared/protocol'
import { allCategories, CUSTOM_LIMITS, MIN_WORDS, secretsOf } from '../../../shared/words'
import { actionOf, refuse, type Ctx, type Engine, type Result, type Score } from '../../engine'
import { deal } from './deal'
import { nextWake, tidy, wakeUp } from './flow'
import { perform } from './moves'
import { blank, type State } from './rules'
import { promptOf, viewOf } from './view'

// برا السالفة, run on the host's phone: plain data, cloned per move. `act`
// clones and moves; `tidy` then lets the table run on and arms its clock;
// `wake` fires the clock.

export type { State } from './rules'

const clone = (s: State): State => structuredClone(s)

/** The group's own categories, cleaned: bounded, never shadowing a built-in. */
function customOf(raw: unknown): Record<string, string[]> {
  const out: Record<string, string[]> = {}
  if (typeof raw !== 'object' || raw === null) return out
  for (const [name, lines] of Object.entries(raw).slice(0, CUSTOM_LIMITS.categories)) {
    const title = name.trim().slice(0, CUSTOM_LIMITS.title)
    if (!title || title in CATEGORIES || !Array.isArray(lines)) continue
    out[title] = lines
      .filter((l): l is string => typeof l === 'string')
      .map((l) => l.trim().slice(0, CUSTOM_LIMITS.chars))
      .filter(Boolean)
      .slice(0, CUSTOM_LIMITS.lines)
  }
  return out
}

function optionsOf(raw: unknown): Result<SalfaOptions> {
  const o = (typeof raw === 'object' && raw !== null ? raw : {}) as Partial<Record<keyof SalfaOptions, unknown>>
  const custom = customOf(o.custom)
  const all = allCategories(custom)
  const wanted = Array.isArray(o.enabled) ? o.enabled : Object.keys(all)
  const enabled = [...new Set(wanted)].filter((c): c is string => typeof c === 'string' && secretsOf(all[c]).length >= MIN_WORDS)
  if (enabled.length === 0) return refuse('فعّلوا سالفة وحدة على الأقل')
  const mode = o.mode ?? DEFAULT_OPTIONS.mode
  const hands = o.hands ?? DEFAULT_OPTIONS.hands
  const rings = o.rings ?? DEFAULT_OPTIONS.rings
  if (mode !== 'talk' && mode !== 'type') return refuse('إعدادات اللعبة مو صحيحة')
  if (hands !== 0 && hands !== 1 && hands !== 3 && hands !== 5) return refuse('إعدادات اللعبة مو صحيحة')
  if (rings !== 1 && rings !== 2) return refuse('إعدادات اللعبة مو صحيحة')
  return { enabled, custom, mode, hands, rings }
}

/** Who is here now: a dealt phone gone is noted with when, and forgotten when back. */
function noteAway(s: State, ctx: Ctx): boolean {
  let changed = false
  for (const id of s.ids) {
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

const scores = (s: State): Score[] => s.seats.map((id) => ({ player: id, score: s.scores[id] ?? 0 }))

export const salfa: Engine<State, SalfaOptions> = {
  id: 'salfa',

  options: optionsOf,

  scores,

  start(ctx, options) {
    const s = blank(options, ctx.now)
    s.hands = options.hands === 0 ? Math.min(ctx.ids.length, 12) : options.hands
    deal(s, ctx.ids)
    noteAway(s, ctx)
    tidy(s)
    return s
  },

  act(s, ctx, me, raw) {
    if (s.phase === 'over') return refuse('خلصت اللعبة')
    const t = clone(s)
    t.now = ctx.now
    noteAway(t, ctx)
    const error = perform(t, me, actionOf(raw), me === ctx.hostId, ctx.ids)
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
    tidy(t)
    if (!changed && t.n === n && t.until === s.until) return s
    return t
  },

  wakeAt: nextWake,

  wake(s, ctx) {
    if (s.phase === 'over') return s
    const t = clone(s)
    t.now = ctx.now
    noteAway(t, ctx)
    return wakeUp(t, ctx.ids)
  },

  view: (s, ctx, me) => ({ view: viewOf(s, ctx, me), yourTurn: promptOf(s, ctx, me) }),
}
