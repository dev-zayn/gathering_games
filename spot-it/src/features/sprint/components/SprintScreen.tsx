import { X } from 'lucide-react'
import { Awning } from '@/components/souq/Awning'
import { SymbolCoin } from '@/components/souq/SymbolCoin'
import { Tag } from '@/components/souq/Tag'
import { TinSign } from '@/components/souq/TinSign'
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
 * ضد الساعة in the front door's place: the sign and the clock on the awning,
 * the latest catch, the two trays under the countdown and a miss's ice; at the
 * twentieth tray, the end.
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
      <Awning>
        <TinSign className="-rotate-2 text-24">ضد الساعة</TinSign>
        <Tag tone="turmeric" className="rotate-2 text-20">
          <SprintClock go={run.go} doneAt={run.doneAt} />
        </Tag>
        <Button variant="cream" size="icon" aria-label="رجوع للباب" className="ms-auto rounded-full" onClick={exit}>
          <X />
        </Button>
      </Awning>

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
          <p key={run.taken} role="status" aria-live="polite" className="flex min-h-11 animate-pop items-center justify-center gap-2 font-sign leading-none">
            {run.last === null ? (
              <span className="text-20 text-ink-soft">لگط الشي المشترك!</span>
            ) : (
              <>
                <span className="text-22 text-pistachio-deep">لگطتها!</span>
                <SymbolCoin symbol={run.last} />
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
