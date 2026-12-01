import type { RoomView } from '@shared/protocol'
import { GoldenRoom } from '@/features/golden-hand/GoldenRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/** The round under way: the run on this phone, the race around it. */
export function GamePlay({ room, isHost }: Props) {
  return <GoldenRoom room={room} isHost={isHost} />
}
