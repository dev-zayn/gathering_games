import { X } from 'lucide-react'
import { Marquee } from '@/components/game/Marquee'
import { SymbolBadge } from '@/components/game/SymbolBadge'
import { PixelTag } from '@/components/game/PixelTag'
import { Button } from '@/components/ui/button'
import { CountdownCover } from '@/features/spot-it/components/CountdownCover'
import { FreezeCover } from '@/features/spot-it/components/FreezeCover'
import { useHostNow } from '@/features/spot-it/hooks/use-host-now'
import { useSprint } from '../hooks/use-sprint'
import { scrollToTop } from '../lib/format'
import { SprintBoard } from './SprintBoard'
import { SprintClock } from './SprintClock'
import { SprintOver } from './SprintOver'

interface Props {
  /** Back to the front door: a run under way is thrown away. */
  onExit: () => void
}

/**
 * ضد الساعة in the front door's place: the clock on the marquee, the latest
 * catch, the two cards under the countdown and a miss's freeze; at the
 * twentieth card, the end.
 */
export function SprintScreen({ onExit }: Props) {
  const { run, end, friends, spot, again, shakeOf } = useSprint()
  // The phone is its own clock: a redraw as the deal turns up and as a freeze thaws.
  const now = useHostNow(0, [run.go, run.frozenUntil])
  const started = now >= run.go
  const frozen = run.frozenUntil > now
  const exit = () => {
    scrollToTop()
    onExit()
  }

  return (
    <div className="flex flex-1 flex-col gap-3">
      <Marquee>
        <div className="flex min-w-0 flex-col">
          <PixelTag className="text-coin">TIME ATTACK</PixelTag>
          <span className="truncate font-display text-17 font-extrabold glow-text">ضد الساعة</span>
        </div>
        <SprintClock go={run.go} doneAt={run.doneAt} />
        <Button variant="ghost" size="icon" aria-label="رجوع للباب" className="ms-auto" onClick={exit}>
          <X />
        </Button>
      </Marquee>

      {end ? (
        <SprintOver
          end={end}
          friends={friends}
          onAgain={() => {
            scrollToTop()
            again()
          }}
          onExit={exit}
        />
      ) : (
        <>
          <p key={run.taken} role="status" aria-live="polite" className="flex min-h-11 animate-pixel-pop items-center justify-center gap-2 font-display font-extrabold leading-none">
            {run.last === null ? (
              <span className="text-15 text-ink-faint">لگط الرمز المشترك!</span>
            ) : (
              <>
                <span className="text-17 text-success">لگطتها!</span>
                <SymbolBadge symbol={run.last} />
              </>
            )}
          </p>
          <div className="relative">
            <SprintBoard run={run} faceUp={started} live={started && !frozen} spot={spot} shakeOf={shakeOf} />
            {/* Kept until the first catch so its count is heard to the go. */}
            {run.taken === 0 && <CountdownCover until={run.go} clockOffset={0} />}
            {started && frozen && <FreezeCover until={run.frozenUntil} clockOffset={0} />}
          </div>
        </>
      )}
    </div>
  )
}
