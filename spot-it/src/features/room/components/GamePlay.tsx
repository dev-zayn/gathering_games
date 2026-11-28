import type { ReactNode } from 'react'
import type { RoomView } from '@shared/protocol'
import { SpotRoom } from '@/features/spot-it/components/SpotRoom'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
  /** The room's own keys, for the marquee's end. */
  aside?: ReactNode
}

/** The running game's screen. */
export function GamePlay({ room, isHost, clockOffset, aside }: Props) {
  return <SpotRoom room={room} isHost={isHost} clockOffset={clockOffset} aside={aside} />
}
