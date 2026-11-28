import { X } from 'lucide-react'
import { SPRINT_CARDS } from '@engine/games/spot-it/sprint'
import { SYMBOLS } from '@shared/data/spot-symbols'
import { PixelTag } from '@/components/game/PixelTag'
import { Button } from '@/components/ui/button'
import { CountdownCover } from '@/features/spot-it/components/CountdownCover'
import { FreezeCover } from '@/features/spot-it/components/FreezeCover'
import { useHostNow } from '@/features/spot-it/hooks/use-host-now'
import { cn } from '@/lib/utils'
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
 * ضد الساعة in the front door's place: the clock and the cards cleared, the
 * latest catch, the board under the countdown and a miss's freeze; at the
 * twentieth card, the end.
 */
export function SprintScreen({ onExit }: Props) {
  const { run, end, friends, spot, again, shakeOf } = useSprint()
  // The phone is its own clock: a redraw as the deal turns up and as a freeze thaws.
  const now = useHostNow(0, [run.go, run.frozenUntil])
  const started = now >= run.go
  const frozen = run.frozenUntil > now
  const glyph = run.last === null ? null : (SYMBOLS[run.last]?.glyph ?? '؟')
  const exit = () => {
    scrollToTop()
    onExit()
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-col">
          <PixelTag className="text-coin">TIME ATTACK</PixelTag>
          <span className="truncate font-display text-17 font-extrabold">ضد الساعة</span>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <SprintClock go={run.go} doneAt={run.doneAt} />
          <PixelTag className="text-neon">{`${String(run.taken)}/${String(SPRINT_CARDS)}`}</PixelTag>
        </div>
        <Button variant="ghost" size="icon" aria-label="رجوع للباب" className="-my-2 -me-2" onClick={exit}>
          <X />
        </Button>
      </div>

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
          <p
            key={run.taken}
            role="status"
            aria-live="polite"
            className={cn(
              'flex min-h-10 items-center justify-center text-center font-display',
              glyph ? 'animate-pixel-pop text-17 font-extrabold text-success' : 'text-15 font-bold text-ink-faint',
            )}
          >
            {glyph ? `لگطتها! ${glyph}` : 'لگط الرمز المشترك!'}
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
