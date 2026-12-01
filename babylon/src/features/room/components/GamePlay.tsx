import type { RoomView } from '@shared/protocol'
import { BabylonRoom } from '@/features/babylon/BabylonRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/** The round under way: the run on this phone, the race around it. */
export function GamePlay({ room, isHost }: Props) {
  return <BabylonRoom room={room} isHost={isHost} />
}
