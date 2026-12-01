import type { RoomView } from '@shared/protocol'
import { GoldenLobby } from '@/features/golden-hand/lobby/GoldenLobby'

/** The game's own lobby options and the start key. */
export function GameLobby({ room, isHost }: { room: RoomView; isHost: boolean }) {
  const present = room.players.filter((p) => p.connected).length
  return <GoldenLobby isHost={isHost} present={present} />
}
