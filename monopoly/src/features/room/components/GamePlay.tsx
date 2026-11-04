import type { RoomView } from '@shared/protocol'
import { MonopolyRoom } from '@/features/monopoly/MonopolyRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/** The running game's screen. */
export function GamePlay({ room, isHost, clockOffset }: Props) {
  return <MonopolyRoom room={room} isHost={isHost} clockOffset={clockOffset} />
}
