import { useEffect } from 'react'
import type { Play } from '@shared/domino'
import type { RoomView } from '@shared/protocol'
import { viewOf } from '@/features/room/hooks/use-room'
import { celebrate, haptic } from '@/lib/miniapp'
import { realtime, useRealtime } from '@/lib/realtime/connection'
import { Board } from './board/Board'
import { GameEnd } from './end/GameEnd'
import { RoundPanel } from './end/RoundPanel'
import { useBusy } from './fx/busy-store'
import { handoverStore, useHandover } from './fx/handover-store'
import { useShown } from './fx/shown-store'
import { Theatre } from './fx/Theatre'
import { Hand } from './hand/Hand'
import { Handover } from './hand/Handover'
import { recordWin } from './lib/bests'
import { homeSeat, othersOf, passed, toneOf } from './lib/seats'
import { HomeBar } from './play/HomeBar'
import { SeatPlate } from './play/SeatPlate'
import { TopBar } from './play/TopBar'
import { SheetsLayer } from './sheets/SheetsLayer'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/**
 * The domino table: the others across the top, the chain on the terrazzo, this phone's
 * hand under the thumb, the theatre over it all. The view is the truth; the director plays
 * it, and the table shows what has been played.
 */
export function DominoRoom({ room, isHost, clockOffset }: Props) {
  const view = viewOf(room, 'domino')
  const busy = useBusy(view)
  const shown = useShown()
  const handover = useHandover()
  const { solo } = useRealtime()
  const over = !!view && view.phase === 'over' && !busy
  const you = view?.you ?? null
  // A match alone against the computer celebrates here (and a win is kept); a room's when the host ends it.
  useEffect(() => {
    if (!over || you === null || !solo || passed(view)) return
    const won = view.seats[you]?.place === 1
    celebrate({ kind: won ? 'win' : 'lose' })
    if (won && view.options.bots > 0) recordWin(view.options.level)
  }, [over, you, solo, view])
  if (!view) return null
  const many = passed(view)
  const turnNow = busy ? shown.turn : view.turn
  const curtain = many && view.phase === 'play' && handover !== turnNow
  // Passed round, the hand under the thumb is always the turn's (face down until its player takes the phone).
  const seat = many ? Math.max(0, turnNow) : homeSeat(view)
  const others = many ? view.seats.flatMap((_, i) => (i === seat ? [] : [i])) : othersOf(view)
  const live = !busy && !curtain && view.turn === seat && view.can.play.length > 0
  const team = view.seats[seat]?.team ?? null
  const onPlay = (p: Play) => {
    haptic('short')
    realtime.act({ type: 'play', tile: p.tile, end: p.end })
  }
  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden palace-ground">
      <Theatre view={view} me={room.you} clockOffset={clockOffset} />
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col gap-2 px-3 pt-safe-2 pb-safe-3">
        <TopBar view={view} shown={shown} />
        <div className="flex gap-1.5">
          {others.map((i) => {
            const s = view.seats[i]
            if (!s) return null
            return (
              <SeatPlate
                key={i}
                seat={s}
                index={i}
                tone={toneOf(view, i)}
                count={shown.counts[i] ?? 0}
                score={shown.scores[i] ?? 0}
                knocked={shown.knocks[i] ?? false}
                onTurn={view.phase === 'play' && turnNow === i}
                partner={team !== null && s.team === team && !many}
                deadline={busy ? null : view.deadline}
                clockOffset={clockOffset}
              />
            )
          })}
        </div>
        <Board view={view} shown={shown} live={live} onPlay={onPlay} />
        <HomeBar view={view} shown={shown} busy={busy} seat={seat} tone={toneOf(view, seat)} clockOffset={clockOffset} />
        {view.mine.length === 0 ? null : curtain ? (
          <Handover
            name={view.seats[turnNow]?.name ?? ''}
            count={shown.counts[turnNow] ?? 0}
            onShow={() => {
              handoverStore.set(turnNow)
            }}
          />
        ) : (
          <Hand tiles={shown.hands[seat] ?? []} plays={live ? view.can.play : []} live={live} onPlay={onPlay} />
        )}
      </div>
      <RoundPanel view={view} busy={busy} clockOffset={clockOffset} />
      <GameEnd view={view} isHost={isHost} busy={busy} />
      <SheetsLayer view={view} isHost={isHost} />
    </div>
  )
}
