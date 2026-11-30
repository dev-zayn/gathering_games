import type { RoomView } from '@shared/protocol'
import { ChessRoom } from '@/features/chess/ChessRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/** The running game's screen. */
export function GamePlay({ room, isHost, clockOffset }: Props) {
  return <ChessRoom room={room} isHost={isHost} clockOffset={clockOffset} />
}
