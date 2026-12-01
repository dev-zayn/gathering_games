import type { RoomView } from '@shared/protocol'
import { FleetRoom } from '@/features/fleet/FleetRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/** The round under way: the battle on this phone. */
export function GamePlay({ room, isHost, clockOffset }: Props) {
  return <FleetRoom room={room} isHost={isHost} clockOffset={clockOffset} />
}
