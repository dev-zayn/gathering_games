import type { RoomView } from '@shared/protocol'
import { viewOf } from '@/features/room/hooks/use-room'
import { GameEnd } from './end/GameEnd'
import { Theatre } from './fx/Theatre'
import { useDirector } from './fx/use-director'
import { Dock } from './hud/Dock'
import { TopBar } from './hud/TopBar'
import { useHostNow } from './hud/use-host-now'
import { useClockTicks } from './hud/use-clock-ticks'
import { SheetsLayer } from './sheets/SheetsLayer'
import { Stage } from './stage/Stage'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/**
 * برا السالفة in a room: the rug and its cushions in the middle, what the table
 * is doing at the top, what this phone does at the bottom, the theatre over it
 * all. The view is the truth; the director plays it, and the room shows what
 * has been played.
 */
export function SalfaRoom({ room, isHost, clockOffset }: Props) {
  const view = viewOf(room, 'salfa')
  const now = useHostNow(clockOffset)
  const me = room.you
  useDirector(view, me)
  useClockTicks(view, now)
  if (!view) return null
  return (
    <div className="fixed inset-0 mx-auto flex max-w-md flex-col overflow-hidden floor-ground sm:border-x-[2.5px] sm:border-ink">
      <TopBar view={view} me={me} now={now} />
      <Stage view={view} me={me} />
      <Dock view={view} me={me} />
      <Theatre />
      <SheetsLayer view={view} me={me} isHost={isHost} />
      {view.phase === 'over' && <GameEnd view={view} me={me} isHost={isHost} />}
    </div>
  )
}
