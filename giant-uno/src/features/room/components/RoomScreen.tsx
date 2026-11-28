import { useEffect } from 'react'
import { Loader2, Trophy } from 'lucide-react'
import type { OnlineGameId } from '@shared/games'
import { AppShell } from '@/components/layout/AppShell'
import { Button } from '@/components/ui/button'
import { useHostBar } from '@/hooks/use-host-bar'
import { joinRound, realtime, soloPlay } from '@/lib/realtime/connection'
import { useRoom } from '../hooks/use-room'
import { ConnectionPill } from './ConnectionPill'
import { FrontDoor } from './FrontDoor'
import { GameLobby } from './GameLobby'
import { GamePlay } from './GamePlay'
import { LeaveKey } from './LeaveKey'
import { MatchBanner } from './MatchBanner'
import { MatchKey } from './MatchKey'
import { PlayerList } from './PlayerList'
import { RoundOver } from './RoundOver'
import { TurnAlert } from './TurnAlert'

/**
 * One round of بقت وحدة! in گعدة's room: the host's setup, the table, and the
 * round's end. The room itself (the code, who joins, the start and the
 * results) is the app's. Outside a room, the front door (a title screen of
 * its own), and from it a game against the computer on this phone alone.
 */
export function RoomScreen({ game }: { game: OnlineGameId }) {
  const { room, phase, status, results, isHost, clockOffset, match, solo } = useRoom()
  // In play the game has the whole screen, under its own navigation.
  const playing = phase === 'live' && !!room && room.stage !== 'lobby'
  useHostBar(!playing)

  useEffect(() => {
    void joinRound(game)
  }, [game])

  if (phase === 'no-room') {
    return (
      <AppShell>
        <FrontDoor />
      </AppShell>
    )
  }

  if (playing) {
    return (
      <AppShell>
        <TurnAlert />
        <GamePlay
          room={room}
          isHost={isHost}
          clockOffset={clockOffset}
          solo={solo}
          aside={
            <>
              {!solo && <ConnectionPill status={status} />}
              {match && <MatchKey />}
              {/* The host may end the round early; once the game is decided its own key shows the results. */}
              {isHost && !solo && room.view?.phase !== 'over' && (
                <Button variant="ink" size="icon" aria-label="إنهاء الجولة وعرض النتائج" onClick={() => void realtime.askToFinish()}>
                  <Trophy />
                </Button>
              )}
              <LeaveKey onLeave={solo ? () => void soloPlay.askToLeave() : undefined} />
            </>
          }
        />
      </AppShell>
    )
  }

  return (
    <AppShell>
      <TurnAlert />
      <div className="flex flex-1 flex-col gap-4 px-4 pb-safe-6">
        <header className="flex min-h-12 items-center gap-2 pt-safe-2">
          {room && <span className="rounded-full border-2 border-ink bg-cream px-3 pt-0.5 font-display text-17 leading-snug text-ink shadow-hard">{`الغرفة ${room.code}`}</span>}
          <span className="ms-auto">
            <ConnectionPill status={status} />
          </span>
        </header>
        {match && <MatchBanner match={match} room={room} />}
        {phase === 'booting' || phase === 'waiting' ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3">
            <Loader2 aria-label="جاري الاتصال" className="size-9 animate-spin text-chalk" />
            {phase === 'waiting' && <p className="font-display text-20 text-chalk">ننتظر موبايل صاحب الغرفة…</p>}
          </div>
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
