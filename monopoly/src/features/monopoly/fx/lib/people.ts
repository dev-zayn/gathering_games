import { TOKENS, type TokenId } from '@shared/data/tokens'
import type { MonopolyView, PlayerView } from '@shared/protocol'

const find = (view: MonopolyView, id: string): PlayerView | undefined => view.players.find((p) => p.id === id)

/** A player's name on this table, short enough for a poster on a 360 px phone. */
export const nameOf = (view: MonopolyView, id: string): string => {
  const name = find(view, id)?.name ?? '؟'
  return name.length > 12 ? `${name.slice(0, 11)}…` : name
}

export const tokenOf = (view: MonopolyView, id: string): TokenId | null => find(view, id)?.token ?? null

/** The colour marking everything a player owns. */
export const colorOf = (view: MonopolyView, id: string): string => {
  const token = tokenOf(view, id)
  return token ? TOKENS[token].color : '#e3b23c'
}
