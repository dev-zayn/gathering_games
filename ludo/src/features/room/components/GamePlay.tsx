import type { RoomView } from '@shared/protocol'
import { LudoRoom } from '@/features/ludo/LudoRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/** The round under way: the board on this phone. */
export function GamePlay({ room, isHost, clockOffset }: Props) {
  return <LudoRoom room={room} isHost={isHost} clockOffset={clockOffset} />
}
