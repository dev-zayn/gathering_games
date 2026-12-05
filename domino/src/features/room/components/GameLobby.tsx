import type { RoomView } from '@shared/protocol'
import { DominoLobby } from '@/features/domino/lobby/DominoLobby'

/** The game's own lobby options and the start key. */
export function GameLobby({ room, isHost }: { room: RoomView; isHost: boolean }) {
  const present = room.players.filter((p) => p.connected).length
  return <DominoLobby isHost={isHost} present={present} />
}
