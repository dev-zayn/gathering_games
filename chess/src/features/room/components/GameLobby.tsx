import type { RoomView } from '@shared/protocol'
import { ChessLobby } from '@/features/chess/lobby/ChessLobby'

/** The game's own lobby options and the start key. */
export function GameLobby({ room, isHost }: { room: RoomView; isHost: boolean }) {
  const present = room.players.filter((p) => p.connected).length
  return <ChessLobby isHost={isHost} present={present} />
}
