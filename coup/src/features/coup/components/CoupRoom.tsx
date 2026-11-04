import type { RoomView } from '@shared/protocol'
import { viewOf } from '@/features/room/hooks/use-room'
import { FxLayer } from '../fx/FxLayer'
import { useHostNow } from '../hooks/use-host-now'
import { ActionDock } from './ActionDock'
import { CheatSheet } from './CheatSheet'
import { CourtCenter } from './CourtCenter'
import { EventLog } from './EventLog'
import { GameEnd } from './GameEnd'
import { MyHand } from './MyHand'
import { SeatGrid } from './SeatGrid'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/**
 * انقلاب in a گعدة room: the others round the top, the court in the
 * middle (treasury, deck, the move in the air), the talk of the table,
 * this phone's two cards and purse, and under them what it does now. The
 * theatre plays over it all.
 */
export function CoupRoom({ room, isHost, clockOffset }: Props) {
  const view = viewOf(room, 'coup')
  const now = useHostNow(clockOffset)
  if (!view) return null
  const me = room.you
  const mine = view.seats.find((s) => s.id === me)
  return (
    <div data-fx="table" className="flex flex-1 flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="font-crest text-13 font-bold tracking-widest text-gold/80">{`COUP · ${String(view.gameNo)}`}</p>
        <CheatSheet fifth={view.options.fifth} />
      </div>
      <SeatGrid view={view} me={me} />
      <CourtCenter view={view} me={me} now={now} />
      <EventLog lines={view.log} />
      {mine && <MyHand seat={mine} hand={view.hand} />}
      <section aria-label="شتسوّي" className="rounded-card border border-hairline bg-velvet-deep/70 p-3">
        <ActionDock view={view} me={me} />
      </section>
      <FxLayer log={view.log} me={me} />
      {(view.phase === 'between' || view.phase === 'over') && <GameEnd key={view.gameNo} view={view} me={me} isHost={isHost} now={now} />}
    </div>
  )
}
