import type { RoomView } from '@shared/protocol'
import { DominoRoom } from '@/features/domino/DominoRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/** The round under way: the board on this phone. */
export function GamePlay({ room, isHost, clockOffset }: Props) {
  return <DominoRoom room={room} isHost={isHost} clockOffset={clockOffset} />
}
