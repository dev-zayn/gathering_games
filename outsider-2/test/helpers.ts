import { expect } from 'bun:test'
import { isRefusal, type Ctx } from '@engine/engine'
import { salfa, type State } from '@engine/games/salfa'
import { DEFAULT_OPTIONS, type SalfaEvent, type SalfaOptions, type SalfaView } from '@shared/protocol'
import { applyEvent, sameShown, shownOf } from '@shared/shown'
import { CATEGORY_NAMES } from '@shared/data/categories'

// A table without phones: the engine driven move by move, the way the host's
// table drives it (every move, then `settle`). Every helper move also replays
// its events over the table as it was on each phone, and demands the truth at
// the end of them.

export const NAMES: Record<string, string> = {
  a: 'علي',
  b: 'بشير',
  c: 'جاسم',
  d: 'دنيا',
  e: 'إيمان',
  f: 'فرح',
  g: 'غيث',
  h: 'حسن',
  i: 'إسراء',
  j: 'جنان',
  k: 'كرار',
  l: 'لمى',
  m: 'مصطفى',
}

export const T0 = 1_000_000

export function ctxOf(ids: readonly string[], now = T0, connected: readonly string[] = ids, hostId = 'a'): Ctx {
  return { ids: ids.filter((id) => connected.includes(id)), names: NAMES, connected: new Set(connected), hostId, now }
}

/** A table's players: who is in the room, who of them is online. */
export interface Room {
  ids: string[]
  connected: string[]
}

export const roomOf = (ids: readonly string[]): Room => ({ ids: [...ids], connected: [...ids] })

/** Every step's events replayed over each phone's view before it give that phone's view after it. */
export function expectReplays(before: State, after: State, room: Room, now: number): void {
  const ctx = ctxOf(room.ids, now, room.connected)
  for (const me of room.connected) {
    const shown = shownOf(salfa.view(before, ctx, me).view)
    for (const line of after.log) if (line.n > before.n) applyEvent(shown, line.e)
    const truth = shownOf(salfa.view(after, ctx, me).view)
    if (!sameShown(shown, truth)) expect(shown).toEqual(truth)
  }
}

/** Nothing secret in an event, ever: the word appears only once it has been guessed. */
export function expectNoLeak(before: State, after: State): void {
  for (const line of after.log) {
    if (line.n <= before.n || line.e.k === 'guessed') continue
    expect(JSON.stringify(line.e)).not.toContain(`"${after.secret.word}"`)
  }
}

/** The clock for a test move: past the theatre. */
export const later = (s: State): number => Math.max(s.now, s.busyUntil) + 1

export function start(ids: readonly string[], options: Partial<SalfaOptions> = {}, now = T0): State {
  const parsed = salfa.options({ ...DEFAULT_OPTIONS, enabled: [...CATEGORY_NAMES], ...options })
  if (isRefusal(parsed)) throw new Error(parsed.error)
  const ctx = ctxOf(ids, now)
  return salfa.settle(salfa.start(ctx, parsed), ctx)
}

/** A move that must be taken, then the table settles. */
export function act(s: State, me: string, action: Record<string, unknown>, room: Room = roomOf(s.seats), now = later(s)): State {
  const ctx = ctxOf(room.ids, now, room.connected)
  const next = salfa.act(s, ctx, me, action)
  if (isRefusal(next)) throw new Error(`${me} ${JSON.stringify(action)} refused: ${next.error}`)
  const settled = salfa.settle(next, ctx)
  expectReplays(s, settled, room, now)
  expectNoLeak(s, settled)
  return settled
}

/** A move that must be refused: the refusal's words. */
export function refusal(s: State, me: string, action: Record<string, unknown>, room: Room = roomOf(s.seats), now = later(s)): string {
  const next = salfa.act(s, ctxOf(room.ids, now, room.connected), me, action)
  if (!isRefusal(next)) throw new Error(`${me} ${JSON.stringify(action)} was let through`)
  return next.error
}

/** The host's clock firing at `now` (by default the table's own clock). */
export function tick(s: State, room: Room = roomOf(s.seats), now?: number): State {
  const at = now ?? salfa.wakeAt?.(s) ?? later(s)
  const ctx = ctxOf(room.ids, at, room.connected)
  if (!salfa.wake) throw new Error('no clock')
  const next = salfa.settle(salfa.wake(s, ctx), ctx)
  expectReplays(s, next, room, at)
  expectNoLeak(s, next)
  return next
}

/** Who is here changed: the table settles. */
export function reseat(s: State, room: Room, now = later(s)): State {
  const ctx = ctxOf(room.ids, now, room.connected)
  const next = salfa.settle(s, ctx)
  expectReplays(s, next, room, now)
  return next
}

export function viewOf(s: State, me: string, room: Room = roomOf(s.seats), now = later(s)): SalfaView {
  return salfa.view(s, ctxOf(room.ids, now, room.connected), me).view
}

export const promptFor = (s: State, me: string, room: Room = roomOf(s.seats)): string | null =>
  salfa.view(s, ctxOf(room.ids, later(s), room.connected), me).yourTurn

/** Events since the state `s` as it was. */
export const since = (before: State, after: State): SalfaEvent[] => after.log.filter((l) => l.n > before.n).map((l) => l.e)

export const kinds = (before: State, after: State): string[] => since(before, after).map((e) => e.k)

/** Everyone dealt in looks at their card. */
export function seeAll(s: State, room: Room = roomOf(s.seats)): State {
  let t = s
  for (const id of t.ids) if (room.connected.includes(id) && !t.seen.includes(id)) t = act(t, id, { type: 'seen' }, room)
  return t
}

/** Every question of the hand asked (out loud) or typed and answered. */
export function askAll(s: State, room: Room = roomOf(s.seats)): State {
  let t = s
  while (t.phase === 'ask') {
    const turn = t.turns[t.t]
    if (!turn) break
    if (t.step === 'talk') t = act(t, turn[0], { type: 'asked' }, room)
    else if (t.step === 'q') t = act(t, turn[0], { type: 'question', text: 'تحبه؟' }, room)
    else t = act(t, turn[1], { type: 'answer', text: 'إي' }, room)
  }
  return t
}

/** Everyone votes: `pickOf` says whom. */
export function voteAll(s: State, pickOf: (voter: string, can: string[]) => string, room: Room = roomOf(s.seats)): State {
  let t = s
  for (const id of [...t.ids]) {
    if (t.phase !== 'vote' || !room.connected.includes(id)) continue
    const can = viewOf(t, id, room).can.voteFor
    if (can.length === 0) continue
    t = act(t, id, { type: 'vote', target: pickOf(id, can) }, room)
  }
  return t
}
