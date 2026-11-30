import { expect } from 'bun:test'
import { isRefusal, type Ctx } from '@engine/engine'
import { chess } from '@engine/games/chess'
import type { ChessState } from '@engine/games/chess/rules'
import { BOT_ID, LOCAL_ID } from '@engine/games/chess/rules'
import { DEFAULT_OPTIONS, type ChessEvent, type ChessOptions, type ChessView } from '@shared/protocol'
import { applyEvent, sameShown, shownOf } from '@shared/shown'

// A table without phones: the engine driven move by move, the way the host's
// table drives it (every move, then `settle`). Every helper move also replays
// its events over the board as it was shown, and demands the truth at the end.

export const NAMES: Record<string, string> = { a: 'علي', b: 'بشير', solo: 'إنت' }

export const T0 = 1_000_000

export function ctxOf(ids: readonly string[], now = T0, connected: readonly string[] = ids, hostId = ids[0] ?? ''): Ctx {
  return { ids, names: NAMES, connected: new Set(connected), hostId, now }
}

const humansOf = (s: ChessState): string[] => [s.white, s.black].filter((id) => id !== BOT_ID && id !== LOCAL_ID)

/** A moment after every screen has shown the last event. */
export const later = (s: ChessState): number => Math.max(T0, s.busyUntil) + 1

/** Every step's events replayed over the board before it give the board after it. */
export function expectReplays(before: ChessState, after: ChessState, now: number): void {
  const me = humansOf(after)[0] ?? ''
  const ctx = ctxOf(humansOf(after), now)
  let shown = shownOf(chess.view(before, ctx, me).view)
  for (const line of after.log) if (line.n > before.n) shown = applyEvent(shown, line.e)
  const truth = shownOf(chess.view(after, ctx, me).view)
  if (!sameShown(shown, truth)) throw new Error(`replay differs: ${JSON.stringify(after.log.slice(-4))}`)
}

export function start(options: Partial<ChessOptions> = {}, ids: readonly string[] = ['a', 'b'], now = T0): ChessState {
  const o = chess.options({ ...DEFAULT_OPTIONS, ...options })
  if (isRefusal(o)) throw new Error(o.error)
  return chess.start(ctxOf(ids, now), o)
}

/** A move that must be taken, then the table settles. */
export function act(s: ChessState, me: string, action: Record<string, unknown>, now = later(s), connected?: readonly string[]): ChessState {
  const ctx = ctxOf(humansOf(s), now, connected)
  const next = chess.act(s, ctx, me, action)
  if (isRefusal(next)) throw new Error(`${me} ${JSON.stringify(action)} refused: ${next.error}`)
  const settled = chess.settle(next, ctx)
  expectReplays(s, settled, now)
  return settled
}

/** A move that must be refused: the refusal's words. */
export function refusal(s: ChessState, me: string, action: Record<string, unknown>, now = later(s)): string {
  const next = chess.act(s, ctxOf(humansOf(s), now), me, action)
  if (!isRefusal(next)) throw new Error(`${me} ${JSON.stringify(action)} was let through`)
  return next.error
}

/** The host's clock firing at `now`. */
export function tick(s: ChessState, now: number, connected?: readonly string[]): ChessState {
  const ctx = ctxOf(humansOf(s), now, connected)
  if (!chess.wake) throw new Error('no clock')
  const next = chess.settle(chess.wake(s, ctx), ctx)
  expectReplays(s, next, now)
  return next
}

export function viewOf(s: ChessState, me: string, now = later(s), connected?: readonly string[]): ChessView {
  return chess.view(s, ctxOf(humansOf(s), now, connected), me).view
}

export const ringOf = (s: ChessState, me: string, now = later(s)): string | null => chess.view(s, ctxOf(humansOf(s), now), me).yourTurn

/** Events since the state `before`. */
export const since = (before: ChessState, after: ChessState): ChessEvent[] => after.log.filter((l) => l.n > before.n).map((l) => l.e)

/** Plays a list of UCI moves, each by the side to move. */
export function moves(s: ChessState, list: readonly string[]): ChessState {
  let at = s
  for (const uci of list) {
    const side = at.fens[at.fens.length - 1]?.split(' ')[1] === 'b' ? 'b' : 'w'
    const id = side === 'w' ? at.white : at.black
    at = act(at, id === LOCAL_ID ? at.white : id, { type: 'move', uci })
  }
  return at
}

export { expect }
