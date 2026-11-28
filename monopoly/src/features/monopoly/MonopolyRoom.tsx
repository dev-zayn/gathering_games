import { useEffect } from 'react'
import type { RoomView } from '@shared/protocol'
import { celebrate } from '@/lib/miniapp'
import { useRealtime } from '@/lib/realtime/connection'
import { viewOf } from '@/features/room/hooks/use-room'
import { Theatre } from './fx/Theatre'
import { useDirector } from './fx/use-director'
import { useHostNow } from './hud/use-host-now'
import { ActionDock } from './hud/ActionDock'
import { AuctionPanel } from './hud/AuctionPanel'
import { OrderRoll } from './hud/OrderRoll'
import { PlayerRail } from './hud/PlayerRail'
import { TokenPicker } from './hud/TokenPicker'
import { TradeInbox } from './hud/TradeInbox'
import { GameEnd } from './end/GameEnd'
import { openDeed } from './sheets/open-deed'
import { SheetsLayer } from './sheets/SheetsLayer'
import { Stage } from './stage/Stage'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/**
 * طابو in a room: the board behind everything, the players along the top, what
 * this phone does at the bottom, the theatre over it all. The view is the truth;
 * the director plays it, and the board shows what has been played.
 */
export function MonopolyRoom({ room, isHost, clockOffset }: Props) {
  const view = viewOf(room, 'monopoly')
  const now = useHostNow(clockOffset)
  const me = room.you
  const { solo } = useRealtime()
  useDirector(view, me, clockOffset)
  // A round in a room celebrates when the host ends it; a game on this phone alone does here.
  const winner = solo && view?.phase === 'over' ? view.winner : null
  useEffect(() => {
    if (winner) celebrate({ kind: winner === me ? 'win' : 'lose' })
  }, [winner, me])
  if (!view) return null
  return (
    <div className="fixed inset-0 overflow-hidden bg-palace">
      <Stage me={me} onTile={openDeed} />
      <Theatre view={view} me={me} />
      {view.phase === 'pick' ? (
        <TokenPicker view={view} me={me} now={now} />
      ) : (
        <>
          <PlayerRail view={view} me={me} now={now} />
          {view.phase === 'order' && <OrderRoll view={view} me={me} now={now} />}
          {view.phase === 'play' && <ActionDock view={view} me={me} now={now} isHost={isHost} />}
          {view.auction && <AuctionPanel view={view} me={me} now={now} />}
          <TradeInbox view={view} me={me} now={now} />
          <SheetsLayer view={view} me={me} now={now} isHost={isHost} />
          {view.phase === 'over' && <GameEnd view={view} me={me} now={now} isHost={isHost} />}
        </>
      )}
    </div>
  )
}
