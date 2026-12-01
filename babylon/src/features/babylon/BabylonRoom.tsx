import { useEffect } from 'react'
import type { RoomView } from '@shared/protocol'
import { celebrate } from '@/lib/miniapp'
import { useRealtime } from '@/lib/realtime/connection'
import { viewOf } from '@/features/room/hooks/use-room'
import { BazaarScreen } from './bazaar/BazaarScreen'
import { Cashout } from './end/Cashout'
import { RaceBoard } from './end/RaceBoard'
import { RunEnd } from './end/RunEnd'
import { useBusy } from './fx/busy-store'
import { useShown } from './fx/shown-store'
import { Theatre } from './fx/Theatre'
import { TopBar } from './hud/TopBar'
import { MapScreen } from './map/MapScreen'
import { SheetsLayer } from './sheets/SheetsLayer'
import { TableScreen } from './table/TableScreen'

/**
 * جنجفة بابل at the table: the run's screen for where it stands (the gate's map,
 * a trial, the pay, the bazaar, the end), the theatre over it all. The view is
 * the truth; the director plays it, and the screen follows what has been played.
 */
export function BabylonRoom({ room, isHost }: { room: RoomView; isHost: boolean }) {
  const view = viewOf(room, 'babylon')
  const busy = useBusy(view)
  const shown = useShown()
  const { solo } = useRealtime()
  const run = view?.run ?? null
  const stage = shown.stage ?? run?.stage ?? null
  // A run alone celebrates its end here; a room's race when the host ends it.
  const ended = solo && !busy && (stage === 'won' || stage === 'lost') ? stage : null
  useEffect(() => {
    if (ended) celebrate({ kind: ended === 'won' ? 'win' : 'lose' })
  }, [ended])
  if (!view) return null

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden palace-ground">
      <Theatre view={view} />
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col gap-2 px-3 pt-safe-2 pb-safe-3">
        <TopBar view={view} />
        {!run ? (
          <div className="flex flex-col gap-3 pt-4">
            <p className="text-center text-15 font-semibold text-ink-soft">السباق بدأ قبل ما تدخل. تابع منو يوصل أبعد:</p>
            <RaceBoard racers={view.racers} you={null} />
          </div>
        ) : stage === 'trial' ? (
          <TableScreen run={run} busy={busy} />
        ) : stage === 'cashout' ? (
          <div className="flex flex-1 flex-col justify-center">
            <Cashout run={run} busy={busy} />
          </div>
        ) : stage === 'bazaar' ? (
          <BazaarScreen run={run} busy={busy} />
        ) : stage === 'map' ? (
          <MapScreen run={run} busy={busy} />
        ) : (
          <RunEnd key={`${run.stage}-${String(run.gate)}`} view={view} run={run} isHost={isHost} />
        )}
      </div>
      <SheetsLayer view={view} isHost={isHost} busy={busy} />
    </div>
  )
}
