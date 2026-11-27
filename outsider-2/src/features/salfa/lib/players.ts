import type { PlayerView, SalfaView } from '@shared/protocol'

/** A player of the view by id. */
export const playerOf = (view: SalfaView, id: string | null | undefined): PlayerView | undefined =>
  id ? view.players.find((p) => p.id === id) : undefined

/** «إنت» for this phone, the name for anyone else. */
export const nameFor = (view: SalfaView, id: string | null | undefined, me: string): string =>
  id === me ? 'إنت' : (playerOf(view, id)?.name ?? '؟')

/** Best first; a tie keeps the order of play. */
export const standings = (view: SalfaView): PlayerView[] =>
  view.players.filter((p) => p.dealt || p.score > 0).toSorted((a, b) => b.score - a.score)

/** The seats round the rug: this hand's players in the order of play, this phone's at the bottom. */
export function seatOrder(ids: readonly string[], me: string): string[] {
  const at = ids.indexOf(me)
  return at < 0 ? [...ids] : [...ids.slice(at), ...ids.slice(0, at)]
}
