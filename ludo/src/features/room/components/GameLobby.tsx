import type { RoomView } from '@shared/protocol'
import { LudoLobby } from '@/features/ludo/lobby/LudoLobby'

/** The game's own lobby options and the start key. */
export function GameLobby({ room, isHost }: { room: RoomView; isHost: boolean }) {
  const present = room.players.filter((p) => p.connected).length
  return <LudoLobby isHost={isHost} present={present} />
}
