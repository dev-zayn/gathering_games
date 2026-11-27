import type { RoomView } from '@shared/protocol'
import { SalfaLobby } from '@/features/salfa/lobby/SalfaLobby'

interface Props {
  room: RoomView
  isHost: boolean
}

/** The game's own lobby options and the start key. */
export function GameLobby({ room, isHost }: Props) {
  const present = room.players.filter((p) => p.connected).length
  return <SalfaLobby isHost={isHost} present={present} />
}
