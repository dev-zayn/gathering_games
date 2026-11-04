import { TOKENS } from '@shared/data/tokens'
import { BANK, POT, type MonopolyView, type Party, type PlayerView } from '@shared/protocol'

// Who is who on a phone: a player's name and colour, and the players in the
// order this phone draws them. Pure.

/** Before a token is picked: the faint ink. */
const NO_TOKEN = '#8796c6'

export const playerOf = (view: MonopolyView, id: string | null | undefined): PlayerView | null => view.players.find((p) => p.id === id) ?? null

export const nameOf = (view: MonopolyView, id: string | null | undefined): string => playerOf(view, id)?.name ?? '؟'

export const colorOf = (player: PlayerView | null): string => (player?.token ? TOKENS[player.token].color : NO_TOKEN)

/** Self first, then the others in the order of play. */
export function selfFirst(players: readonly PlayerView[], me: string): PlayerView[] {
  const at = players.findIndex((p) => p.id === me)
  if (at < 0) return [...players]
  return [...players.slice(at), ...players.slice(0, at)]
}

/** A party of a money move, in words. */
export function partyName(view: MonopolyView, party: Party): string {
  if (party === BANK) return 'البنك'
  if (party === POT) return 'الگراج'
  return nameOf(view, party)
}

/** Best first: the winner, those still playing by worth, then the last out before the first out. */
export function standings(view: MonopolyView): PlayerView[] {
  const outAt = (p: PlayerView) => view.outOrder.indexOf(p.id)
  return [...view.players].sort((a, b) => {
    if (a.id === view.winner) return -1
    if (b.id === view.winner) return 1
    const ao = outAt(a)
    const bo = outAt(b)
    if (ao < 0 && bo >= 0) return -1
    if (bo < 0 && ao >= 0) return 1
    if (ao >= 0 && bo >= 0) return bo - ao
    return b.worth - a.worth
  })
}
