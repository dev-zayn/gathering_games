import type { RoomView } from '@shared/protocol'
import { CoupRoom } from '@/features/coup/components/CoupRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/** The running game's screen. */
export function GamePlay({ room, isHost, clockOffset }: Props) {
  return <CoupRoom room={room} isHost={isHost} clockOffset={clockOffset} />
}
