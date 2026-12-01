import { useEffect } from 'react'
import { Menu } from 'lucide-react'
import type { RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { celebrate } from '@/lib/miniapp'
import { useRealtime } from '@/lib/realtime/connection'
import { viewOf } from '@/features/room/hooks/use-room'
import { BattleScreen } from './battle/BattleScreen'
import { GameEnd } from './end/GameEnd'
import { useBusy } from './fx/busy-store'
import { useShown } from './fx/shown-store'
import { Theatre } from './fx/Theatre'
import { SetupScreen } from './setup/SetupScreen'
import { SheetsLayer } from './sheets/SheetsLayer'
import { sheets } from './sheets/sheets-store'
import { recordWin } from './lib/bests'

interface Props {
  room: RoomView
  isHost: boolean
  clockOffset: number
}

/**
 * معركة الأساطيل at the table: the fleets laid out in secret, then the battle, the
 * theatre over it all. The view is the truth; the director plays it, and the grids
 * show what has been played.
 */
export function FleetRoom({ room, isHost, clockOffset }: Props) {
  const view = viewOf(room, 'fleet')
  const busy = useBusy(view)
  const shown = useShown()
  const { solo } = useRealtime()
  const over = !!view && view.phase === 'over' && !busy && view.result ? view.result : null
  const you = view?.you ?? null
  // A battle alone celebrates here (and a classic win counts on the board); a room's round when the host ends it.
  useEffect(() => {
    if (!over || you === null || !solo) return
    const won = over.winner === you
    celebrate({ kind: won ? 'win' : 'lose' })
    if (won && view?.options.mode === 'classic') recordWin(view.sides[you].attacks)
  }, [over, you, solo, view])
  if (!view) return null
  const phase = busy ? shown.phase : view.phase
  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden palace-ground">
      <Theatre view={view} me={room.you} clockOffset={clockOffset} />
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col gap-2 px-3 pt-safe-2 pb-safe-2">
        <div className="flex min-h-10 items-center">
          <Button
            variant="outline"
            size="icon"
            aria-label="القائمة"
            className="size-10 rounded-full border-2 border-lapis-lit wood-face text-gold shadow-key"
            onClick={() => {
              sheets.open({ kind: 'more' })
            }}
          >
            <Menu />
          </Button>
          <span className="flex-1 text-center font-decree text-16 text-ink-soft">{view.options.mode === 'advanced' ? 'المعركة المتقدمة' : 'المعركة الكلاسيكية'}</span>
          <span className="size-10" />
        </div>
        {you === null ? (
          <p className="pt-10 text-center text-15 text-ink-soft">المعركة بين لاعبين. أنت تتابع.</p>
        ) : phase === 'setup' ? (
          <SetupScreen view={view} busy={busy} />
        ) : (
          <BattleScreen view={view} you={you} busy={busy} />
        )}
      </div>
      <GameEnd view={view} isHost={isHost} busy={busy} />
      <SheetsLayer view={view} isHost={isHost} />
    </div>
  )
}
