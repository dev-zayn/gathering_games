import type { RoomView } from '@shared/protocol'
import { UnoRoom } from '@/features/giant-uno/components/UnoRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
  /** Against the computer, on this phone alone. */
  solo?: boolean
}

/** The running game's screen. */
export function GamePlay({ room, isHost, clockOffset, solo = false }: Props) {
  return <UnoRoom room={room} isHost={isHost} clockOffset={clockOffset} solo={solo} />
}
