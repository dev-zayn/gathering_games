import type { ReactNode } from 'react'
import type { RoomView } from '@shared/protocol'
import { TableScreen } from '@/features/giant-uno/table/TableScreen'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
  /** Against the computer, on this phone alone. */
  solo?: boolean
  /** The room's own keys, at the table bar's end. */
  aside?: ReactNode
}

/** The running game's screen. */
export function GamePlay({ room, isHost, clockOffset, solo = false, aside }: Props) {
  return <TableScreen room={room} isHost={isHost} clockOffset={clockOffset} solo={solo} aside={aside} />
}
