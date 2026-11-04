import type { RoomView } from '@shared/protocol'
import { MonopolyLobby } from '@/features/monopoly/lobby/MonopolyLobby'

interface Props {
  room: RoomView
  isHost: boolean
}

/** The game's own lobby options and the start key. */
export function GameLobby({ room, isHost }: Props) {
  const present = room.players.filter((p) => p.connected).length
  return <MonopolyLobby isHost={isHost} present={present} />
}
