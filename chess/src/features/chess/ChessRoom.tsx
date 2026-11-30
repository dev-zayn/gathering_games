import { useEffect } from 'react'
import type { Side, Square } from '@shared/chess/types'
import type { RoomView } from '@shared/protocol'
import { celebrate } from '@/lib/miniapp'
import { useRealtime } from '@/lib/realtime/connection'
import { viewOf } from '@/features/room/hooks/use-room'
import { Board } from './board/Board'
import { usePlay } from './board/play-store'
import { usePrefs } from './board/prefs-store'
import { useShown } from './board/shown-store'
import { useLegal } from './board/use-legal'
import { useSent } from './board/use-sent'
import { GameEnd } from './end/GameEnd'
import { useBusy } from './fx/busy-store'
import { Theatre } from './fx/Theatre'
import { Dock } from './hud/Dock'
import { MoveStrip } from './hud/MoveStrip'
import { OfferBanner } from './hud/OfferBanner'
import { PlayerPlate } from './hud/PlayerPlate'
import { useHostNow } from './hud/use-host-now'
import { homeSide } from './lib/players'
import { SheetsLayer } from './sheets/SheetsLayer'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/**
 * كش ملك at the table: the other side's plate at the top, the board, this phone's plate
 * and its keys at the bottom, the theatre over it all. The view is the truth; the
 * director plays it, and the board shows what has been played.
 */
export function ChessRoom({ room, isHost, clockOffset }: Props) {
  const view = viewOf(room, 'chess')
  const now = useHostNow(clockOffset)
  const me = room.you
  const { solo } = useRealtime()
  const busy = useBusy(view)
  const shown = useShown()
  const { sent } = usePlay()
  const { turned } = usePrefs()
  useSent(view)
  // A round in a room celebrates when the host ends it; a game on this phone alone does here.
  const over = solo && view?.phase === 'over' && view.result ? view.result : null
  const mine = view?.you
  useEffect(() => {
    if (!over || !mine) return
    if (over.winner === null) celebrate({ kind: 'draw' })
    else if (mine !== 'both') celebrate({ kind: over.winner === mine ? 'win' : 'lose' })
  }, [over, mine])
  const open = !!view && view.can.move && !busy && sent !== view.fen && !shown.over
  const legal = useLegal(view?.fen ?? '', open)
  if (!view) return null

  const home: Side = homeSide(view)
  const bottom: Side = turned ? (home === 'w' ? 'b' : 'w') : home
  const top: Side = bottom === 'w' ? 'b' : 'w'
  const toppled: Square | null = shown.over && view.result?.winner ? kingOf(view.fen, view.result.winner === 'w' ? 'b' : 'w') : null
  const plays = (side: Side) => view.you === side || view.you === 'both'

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden palace-ground">
      <Theatre view={view} me={me} />
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col justify-center gap-2 px-2 pt-safe-2 pb-safe-2">
        <PlayerPlate view={view} side={top} now={now} mine={plays(top) && view.you !== 'both'} />
        <MoveStrip sans={view.sans} />
        <div className="mx-auto w-full" style={{ maxWidth: 'min(100%, calc(100dvh - 17.5rem))' }}>
          <Board flip={bottom === 'b'} legal={legal} side={view.turn} fen={view.fen} toppled={toppled} />
        </div>
        <div className="relative">
          {/* A draw on the table floats over the board's edge: the board never shrinks for it. */}
          <div className="absolute inset-x-1 bottom-full z-30 mb-2">
            <OfferBanner view={view} busy={busy} />
          </div>
          <PlayerPlate view={view} side={bottom} now={now} mine={plays(bottom) && view.you !== 'both'} />
        </div>
        {/* The result's card takes the keys' place once it is up. */}
        <div className={view.phase === 'over' && !busy ? 'invisible' : undefined}>
          <Dock view={view} busy={busy} />
        </div>
      </div>
      <GameEnd view={view} isHost={isHost} busy={busy} />
      <SheetsLayer view={view} isHost={isHost} />
    </div>
  )
}

/** The square of `side`'s king in a FEN. */
function kingOf(fen: string, side: Side): Square | null {
  const rows = (fen.split(' ')[0] ?? '').split('/')
  const k = side === 'w' ? 'K' : 'k'
  for (let r = 0; r < rows.length; r++) {
    let file = 0
    for (const ch of rows[r] ?? '') {
      if (ch >= '1' && ch <= '8') file += Number(ch)
      else {
        if (ch === k) return (7 - r) * 8 + file
        file += 1
      }
    }
  }
  return null
}
