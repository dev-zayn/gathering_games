import { useEffect } from 'react'
import { Loader2, Trophy } from 'lucide-react'
import type { OnlineGameId } from '@shared/games'
import { AppShell } from '@/components/layout/AppShell'
import { Button } from '@/components/ui/button'
import { useHostBar } from '@/hooks/use-host-bar'
import { joinRound, realtime } from '@/lib/realtime/connection'
import { useRoom } from '../hooks/use-room'
import { ConnectionPill } from './ConnectionPill'
import { FrontDoor } from './FrontDoor'
import { GameDoor } from './GameDoor'
import { GameLobby } from './GameLobby'
import { GamePlay } from './GamePlay'
import { MatchBanner } from './MatchBanner'
import { PlayerList } from './PlayerList'
import { RoundOver } from './RoundOver'
import { TurnAlert } from './TurnAlert'

/**
 * One round of طابو in گعدة's room: the host's set-up, the board, and the
 * round's end. The room itself — the code, who joins, the start and the
 * results — is the app's. Opened outside a room: the front door. In play the
 * board has the whole screen, under the game's own navigation.
 */
export function RoomScreen({ game }: { game: OnlineGameId }) {
  const { room, phase, status, results, isHost, clockOffset, match, solo } = useRoom()

  useEffect(() => {
    void joinRound(game)
  }, [game])

  const playing = phase !== 'no-room' && phase !== 'ended' && room?.stage === 'playing'
  useHostBar(!playing)

  if (playing) {
    return (
      <>
        <TurnAlert />
        <GamePlay room={room} isHost={isHost} clockOffset={clockOffset} />
        <div className="pointer-events-none fixed inset-x-0 top-20 z-40 flex flex-col items-center gap-2 px-3">
          <ConnectionPill status={status} />
          {match && !solo && (
            <Button variant="outline" size="sm" className="pointer-events-auto self-end rounded-full" aria-label="البطولة" onClick={() => { realtime.openTournament() }}>
              <Trophy className="text-gold" />
              {match.name}
            </Button>
          )}
        </div>
      </>
    )
  }

  return (
    <AppShell>
      <TurnAlert />
      <div className="flex flex-1 flex-col gap-3 px-3 pt-safe-3 pb-safe-4">
        <div className="flex min-h-7 items-center justify-between">
          <ConnectionPill status={status} />
        </div>
        {match && phase !== 'no-room' && <MatchBanner match={match} room={room} />}

        {phase === 'booting' || phase === 'waiting' ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3">
            <Loader2 aria-label="جاري الاتصال" className="size-8 animate-spin text-gold" />
            {phase === 'waiting' && <p className="text-15 font-semibold text-ink-soft">ننتظر موبايل صاحب الغرفة…</p>}
          </div>
        ) : phase === 'no-room' ? (
          <FrontDoor>
            <GameDoor />
          </FrontDoor>
        ) : phase === 'ended' ? (
          <RoundOver room={room} results={results} />
        ) : room ? (
          <>
            <PlayerList room={room} />
            <GameLobby room={room} isHost={isHost} />
          </>
        ) : null}
      </div>
    </AppShell>
  )
}
