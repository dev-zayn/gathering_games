import { useEffect, useState } from 'react'
import { Loader2, Trophy } from 'lucide-react'
import type { OnlineGameId } from '@shared/games'
import { AppShell } from '@/components/layout/AppShell'
import { Marquee } from '@/components/game/Marquee'
import { PixelTag } from '@/components/game/PixelTag'
import { Button } from '@/components/ui/button'
import { SprintScreen } from '@/features/sprint/components/SprintScreen'
import { scrollToTop } from '@/features/sprint/lib/format'
import { useHostBar } from '@/hooks/use-host-bar'
import { joinRound, realtime } from '@/lib/realtime/connection'
import { useRoom } from '../hooks/use-room'
import { ConnectionPill } from './ConnectionPill'
import { FrontDoor } from './FrontDoor'
import { GameLobby } from './GameLobby'
import { GamePlay } from './GamePlay'
import { LeaveKey } from './LeaveKey'
import { MatchBanner } from './MatchBanner'
import { PlayerList } from './PlayerList'
import { RoundOver } from './RoundOver'
import { TurnAlert } from './TurnAlert'

/**
 * One round of لگطها in گعدة's room: the host's pick of a mini-game, the
 * table, and the round's end. The room itself — the code, who joins, the
 * start and the results — is the app's. Outside a room, the front door (a
 * title screen of its own), and from it ضد الساعة on this phone alone.
 */
export function RoomScreen({ game }: { game: OnlineGameId }) {
  const { room, phase, status, results, isHost, clockOffset, match } = useRoom()
  // ضد الساعة: a run on this phone alone, in the front door's place.
  const [solo, setSolo] = useState(false)
  const sprinting = solo && phase === 'no-room'
  // In play the game has the whole screen, under its own navigation.
  const playing = phase === 'live' && !!room && room.stage !== 'lobby'
  useHostBar(!(playing || sprinting))

  useEffect(() => {
    void joinRound(game)
  }, [game])

  if (phase === 'no-room' && !sprinting) {
    return (
      <AppShell>
        <FrontDoor
          onSolo={() => {
            scrollToTop()
            setSolo(true)
          }}
        />
      </AppShell>
    )
  }

  return (
    <AppShell>
      <TurnAlert />
      <div className="flex flex-1 flex-col gap-4 px-4 pb-safe-6 pixel-grid">
        {sprinting ? (
          <SprintScreen
            onExit={() => {
              setSolo(false)
            }}
          />
        ) : playing ? (
          <>
            <GamePlay
              room={room}
              isHost={isHost}
              clockOffset={clockOffset}
              aside={
                <>
                  <ConnectionPill status={status} />
                  {/* The host may end the round early; once the mini-game is decided its own key shows the results. */}
                  {isHost && room.view?.phase !== 'over' && (
                    <Button variant="ghost" size="icon" aria-label="إنهاء الجولة وعرض النتائج" className="text-coin" onClick={() => void realtime.askToFinish()}>
                      <Trophy />
                    </Button>
                  )}
                  <LeaveKey />
                </>
              }
            />
            {match && <MatchBanner match={match} room={room} />}
          </>
        ) : (
          <>
            <Marquee>
              {room && <PixelTag className="text-coin">{`ROOM ${room.code}`}</PixelTag>}
              <span className="ms-auto">
                <ConnectionPill status={status} />
              </span>
            </Marquee>
            {match && <MatchBanner match={match} room={room} />}
            {phase === 'booting' || phase === 'waiting' ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3">
                <Loader2 aria-label="جاري الاتصال" className="size-8 animate-spin text-neon" />
                {phase === 'waiting' && <p className="font-display text-15 font-bold text-ink-soft">ننتظر موبايل صاحب الغرفة…</p>}
              </div>
            ) : phase === 'ended' ? (
              <RoundOver room={room} results={results} />
            ) : room ? (
              <>
                <PlayerList room={room} />
                <GameLobby room={room} isHost={isHost} />
              </>
            ) : null}
          </>
        )}
      </div>
    </AppShell>
  )
}
