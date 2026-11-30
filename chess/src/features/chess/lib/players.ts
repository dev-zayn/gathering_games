import type { Side } from '@shared/chess/types'
import type { ChessView, PlayerView } from '@shared/protocol'

export const playerOn = (view: ChessView, side: Side): PlayerView | undefined => view.players.find((p) => p.side === side)

export const nameOn = (view: ChessView, side: Side): string => playerOn(view, side)?.name ?? (side === 'w' ? 'الأبيض' : 'الأسود')

/** The side drawn at the bottom of this phone's board: its own (white on a shared phone or for a watcher). */
export const homeSide = (view: ChessView): Side => (view.you === 'b' ? 'b' : 'w')
