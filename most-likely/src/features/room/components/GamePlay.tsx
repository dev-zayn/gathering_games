import type { ReactNode } from 'react'
import type { RoomView } from '@shared/protocol'
import { ShowRoom } from '@/features/most-likely/play/ShowRoom'

interface Props {
  room: RoomView
  isHost: boolean
  /** The room's own keys, at the bar's end. */
  aside?: ReactNode
}

/** The running game's screen. */
export function GamePlay({ room, isHost, aside }: Props) {
  return <ShowRoom room={room} isHost={isHost} aside={aside} />
}
