import { useEffect } from 'react'
import { Menu } from 'lucide-react'
import { turn, yardBox } from '@shared/ludo'
import type { RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { viewOf } from '@/features/room/hooks/use-room'
import { celebrate, haptic } from '@/lib/miniapp'
import { realtime, useRealtime } from '@/lib/realtime/connection'
import { Board } from './board/Board'
import { GameEnd } from './end/GameEnd'
import { useBusy } from './fx/busy-store'
import { useShown } from './fx/shown-store'
import { Theatre } from './fx/Theatre'
import { recordWin } from './lib/bests'
import { passed, turnsOf } from './lib/seats'
import { RollBar } from './play/RollBar'
import { SeatPlate } from './play/SeatPlate'
import { SheetsLayer } from './sheets/SheetsLayer'
import { sheets } from './sheets/sheets-store'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/**
 * لودو at the table: the board with this phone's colour at the bottom left, each seat's
 * plate by its corner, the die under the thumb, the theatre over it all. The view is the
 * truth; the director plays it, and the board shows what has been played.
 */
export function LudoRoom({ room, isHost, clockOffset }: Props) {
  const view = viewOf(room, 'ludo')
  const busy = useBusy(view)
  const shown = useShown()
  const { solo } = useRealtime()
  const over = !!view && view.phase === 'over' && !busy
  const you = view?.you ?? null
  // A game alone against the computer celebrates here (and a win counts on the board); a room's when the host ends it.
  useEffect(() => {
    if (!over || you === null || !solo || passed(view)) return
    const won = view.places[0] === you
    celebrate({ kind: won ? 'win' : 'lose' })
    if (won && view.options.bots > 0) recordWin(view.seats[you]?.turns ?? 0)
  }, [over, you, solo, view])
  if (!view) return null
  const turns = turnsOf(view)
  const onTurn = busy ? shown.turn : view.turn
  /** The seat in each corner of this phone's board. */
  const corner = (r: number, c: number) => view.seats.findIndex((s) => {
    const at = turn(yardBox(s.colour), turns, 6)
    return at.r === r && at.c === c
  })
  const plate = (seat: number, flip: boolean) => {
    const s = view.seats[seat]
    if (!s) return <span className="h-14" />
    return (
      <SeatPlate
        seat={s}
        index={seat}
        pawns={shown.pawns[seat] ?? []}
        die={shown.dice[seat] ?? null}
        onTurn={view.phase === 'play' && onTurn === seat}
        mine={view.mine.includes(seat) && !passed(view)}
        place={shown.places.includes(seat) ? shown.places.indexOf(seat) + 1 : null}
        out={shown.out[seat] ?? false}
        deadline={busy ? null : view.deadline}
        clockOffset={clockOffset}
        flip={flip}
      />
    )
  }
  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden palace-ground">
      <Theatre view={view} me={room.you} clockOffset={clockOffset} />
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col gap-2 px-3 pt-safe-2 pb-safe-3">
        <div className="flex min-h-10 items-center">
          <Button
            variant="outline"
            size="icon"
            aria-label="القائمة"
            className="size-10 rounded-full border-2 border-lapis wood-face text-gold-lit shadow-key"
            onClick={() => {
              sheets.open({ kind: 'more' })
            }}
          >
            <Menu />
          </Button>
          <span className="flex-1 text-center font-decree text-20 text-ink-soft">لودو</span>
          <span className="size-10" />
        </div>
        {/* The board fits the width and the height left over: two rows of plates (3.5rem each) and their gaps. */}
        <div className="relative min-h-0 flex-1 [container-type:size]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex w-[min(100cqw,calc(100cqh-8rem))] flex-col gap-2">
              <div dir="ltr" className="grid grid-cols-2 gap-2">
                {plate(corner(0, 0), false)}
                {plate(corner(0, 9), true)}
              </div>
              <Board
                view={view}
                shown={shown}
                turns={turns}
                live={!busy && view.can.move.length > 0}
                onPick={(pawn) => {
                  haptic('short')
                  realtime.act({ type: 'move', pawn })
                }}
              />
              <div dir="ltr" className="grid grid-cols-2 gap-2">
                {plate(corner(9, 0), false)}
                {plate(corner(9, 9), true)}
              </div>
            </div>
          </div>
        </div>
        <RollBar view={view} shown={shown} busy={busy} />
      </div>
      <GameEnd view={view} isHost={isHost} busy={busy} />
      <SheetsLayer view={view} isHost={isHost} />
    </div>
  )
}
