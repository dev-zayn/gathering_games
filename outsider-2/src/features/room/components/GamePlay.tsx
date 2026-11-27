import type { RoomView } from '@shared/protocol'
import { SalfaRoom } from '@/features/salfa/SalfaRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/** The running game's screen. */
export function GamePlay({ room, isHost, clockOffset }: Props) {
  return <SalfaRoom room={room} isHost={isHost} clockOffset={clockOffset} />
}
