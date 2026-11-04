import { isRefusal, type Ctx } from '@engine/engine'
import { coup } from '@engine/games/coup'
import { blank, type State } from '@engine/games/coup/rules'
import { COPIES, courtOf } from '@shared/data/court'
import { COUP_ROLES, type CoupOptions, type CoupRole, type CoupView } from '@shared/protocol'

// A table without phones: the engine driven move by move, the way the host's
// table drives it (every move, then `settle`).

export const NAMES: Record<string, string> = { a: 'A', b: 'B', c: 'C', d: 'D', e: 'E', f: 'F' }

export const BOX: CoupOptions = { wins: 1, fifth: 'ambassador' }

export function ctxOf(ids: readonly string[], now = 0, connected: readonly string[] = ids, hostId = ids[0] ?? ''): Ctx {
  return { ids, names: NAMES, connected: new Set(connected), hostId, now }
}

/** A move that must be taken, then the table settles. */
export function act(s: State, me: string, action: Record<string, unknown>, now = 0, connected?: readonly string[]): State {
  const ctx = ctxOf(s.ids, now, connected)
  const next = coup.act(s, ctx, me, action)
  if (isRefusal(next)) throw new Error(`${me} ${JSON.stringify(action)} refused: ${next.error}`)
  return coup.settle(next, ctx)
}

/** A move that must be refused: the refusal's words. */
export function refusal(s: State, me: string, action: Record<string, unknown>, now = 0): string {
  const next = coup.act(s, ctxOf(s.ids, now), me, action)
  if (!isRefusal(next)) throw new Error(`${me} ${JSON.stringify(action)} was let through`)
  return next.error
}

/** The host's clock firing at `now`. */
export function tick(s: State, now: number): State {
  if (!coup.wake) throw new Error('no clock')
  return coup.wake(s, ctxOf(s.ids, now))
}

export function viewOf(s: State, me: string, now = 0, connected?: readonly string[]): CoupView {
  return coup.view(s, ctxOf(s.ids, now, connected), me).view
}

interface Deal {
  options?: CoupOptions
  coins?: Record<string, number>
  /** Cards already lost, face up. */
  lost?: Record<string, CoupRole[]>
}

/**
 * A game dealt by hand: each player's characters (two or one, with `lost`
 * making up the two), two coins each unless given, the first to move. The
 * court holds the rest of the box.
 */
export function table(hands: Record<string, CoupRole[]>, { options = BOX, coins = {}, lost = {} }: Deal = {}): State {
  const ids = Object.keys(hands)
  const s = blank(options, ids)
  const free = new Set(courtOf(options))
  const take = (role: CoupRole) => {
    const base = COUP_ROLES.indexOf(role) * COPIES
    const card = [base, base + 1, base + 2].find((c) => free.has(c))
    if (card === undefined) throw new Error(`no ${role} left`)
    free.delete(card)
    return card
  }
  for (const id of ids) {
    s.hands[id] = (hands[id] ?? []).map(take)
    s.lost[id] = (lost[id] ?? []).map(take)
    s.coins[id] = coins[id] ?? 2
  }
  s.court = [...free]
  s.out = ids.filter((id) => s.hands[id]?.length === 0)
  s.gameNo = 1
  s.until = 45_000
  return s
}

/** Every card of the box once: in a hand, face up, in the court or in an exchange's draw. */
export function sound(s: State): string | null {
  const all = [...Object.values(s.hands).flat(), ...Object.values(s.lost).flat(), ...s.court, ...s.drawn].sort((x, y) => x - y)
  const box = courtOf(s.options).sort((x, y) => x - y)
  if (JSON.stringify(all) !== JSON.stringify(box)) return `cards ${JSON.stringify(all)}`
  for (const id of s.ids) {
    if ((s.coins[id] ?? 0) < 0) return `${id} owes coins`
    if ((s.hands[id]?.length ?? 0) + (s.lost[id]?.length ?? 0) !== 2) return `${id} holds the wrong number`
    if ((s.hands[id]?.length ?? 0) === 0 && s.phase !== 'between' && s.phase !== 'over' && !s.out.includes(id)) return `${id} out unrecorded`
  }
  return null
}

/** The cards of a role in a hand. */
export const rolesIn = (s: State, id: string): CoupRole[] => (s.hands[id] ?? []).map((c) => COUP_ROLES[Math.floor(c / COPIES)] ?? 'duke')
