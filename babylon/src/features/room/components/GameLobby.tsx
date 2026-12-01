import type { RoomView } from '@shared/protocol'
import { BabylonLobby } from '@/features/babylon/lobby/BabylonLobby'

/** The game's own lobby options and the start key. */
export function GameLobby({ room, isHost }: { room: RoomView; isHost: boolean }) {
  const present = room.players.filter((p) => p.connected).length
  return <BabylonLobby isHost={isHost} present={present} />
}
