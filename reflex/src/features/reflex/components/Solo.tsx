import { ArrowRight, Timer } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { PixelTag } from '@/components/game/PixelTag'
import { Button } from '@/components/ui/button'
import { useHostBar } from '@/hooks/use-host-bar'
import { useHiScores } from '@/lib/hi-scores'
import { SOLO_HI, lightOf } from '@/lib/solo-run'
import { door } from '../door-store'
import { useSoloRun } from '../hooks/use-solo-run'
import { FriendsBoard } from './FriendsBoard'
import { SoloLights } from './SoloLights'
import { SoloOver } from './SoloOver'
import { SoloPad } from './SoloPad'

const back = () => {
  door.close()
}

/**
 * The run alone, from the front door («وحدك»): one pad, five lights, each
 * light's time as it comes, then the average against this phone's best, and
 * the friends' board when گعدة has one. No room.
 */
export function Solo() {
  const hi = useHiScores()[SOLO_HI]
  const { phase, run, lit, friends, tap, start } = useSoloRun()
  const playing = phase.kind === 'armed' || phase.kind === 'time' || phase.kind === 'foul'
  useHostBar(false)

  return (
    <AppShell>
      <div className="flex flex-1 flex-col gap-2 p-2 pt-safe-2 pb-safe-2">
        <div className="flex shrink-0 items-center justify-between gap-2 rounded-card border-2 border-hairline bg-card px-3 py-2">
          <div className="flex flex-col">
            <PixelTag className="text-9 text-ink-faint">SOLO RUN</PixelTag>
            <PixelTag className="text-9 text-coin">{hi === undefined ? 'HI ---' : `HI ${String(hi)}ms`}</PixelTag>
          </div>
          {phase.kind === 'done' ? (
            <Timer aria-hidden className="size-6 text-coin" />
          ) : (
            <Button size="sm" variant="ghost" onClick={back}>
              <ArrowRight />
              رجوع
            </Button>
          )}
        </div>
        {phase.kind === 'done' ? (
          <SoloOver score={phase.score} onAgain={start} onBack={back} />
        ) : (
          <SoloPad phase={phase} run={run} lit={lit} onTap={tap} />
        )}
        <SoloLights
          run={run}
          current={playing ? lightOf(run) : null}
          best={phase.kind === 'done' ? phase.score.best : undefined}
        />
        {phase.kind === 'done' && friends && <FriendsBoard rows={friends} />}
      </div>
    </AppShell>
  )
}
