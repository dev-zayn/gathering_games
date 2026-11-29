import type { RoomView } from '@shared/protocol'
import { ShowLobby } from '@/features/most-likely/lobby/ShowLobby'

interface Props {
  room: RoomView
  isHost: boolean
}

/** The game's own lobby options and the start key. */
export function GameLobby({ room, isHost }: Props) {
  const present = room.players.filter((p) => p.connected).length
  return <ShowLobby isHost={isHost} present={present} />
}
