import type { RoomView } from '@shared/protocol'
import { CoupLobby } from '@/features/coup/components/CoupLobby'

interface Props {
  room: RoomView
  isHost: boolean
}

/** The game's own lobby options and the start key. */
export function GameLobby({ room, isHost }: Props) {
  const present = room.players.filter((p) => p.connected).length
  return <CoupLobby isHost={isHost} present={present} />
}
