import { DoorOpen, RotateCcw } from 'lucide-react'
import { Board } from '@/components/souq/Board'
import { TinSign } from '@/components/souq/TinSign'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { SprintEnd } from '../hooks/use-sprint'
import { missesLine, seconds } from '../lib/format'
import type { BoardRow } from '../lib/sprint-board'
import { FriendsBoard } from './FriendsBoard'

interface Props {
  end: SprintEnd
  /** The friends' board, once the app has answered with one. */
  friends: readonly BoardRow[] | null
  onAgain: () => void
  onExit: () => void
}

/** The twenty cleared: the time on the sign against the phone's best, the way on, and the friends' board when it arrives. */
export function SprintOver({ end, friends, onAgain, onExit }: Props) {
  const { time, previous, newBest, misses } = end
  const head = previous === null ? 'أول وقت إلك!' : newBest ? 'رقم جديد!' : 'ما كسرت رقمك'
  const sub =
    previous === null
      ? 'هسه حاول تكسره'
      : newBest
        ? `كان أحسن وقت إلك ${seconds(previous)} ثانية`
        : `أحسن وقت إلك ${seconds(previous)} ثانية`

  return (
    <div className="flex flex-col gap-3">
      <Board className="flex flex-col items-center gap-2 py-6 text-center">
        <p className={cn('font-sign text-28 leading-none', newBest ? 'text-pistachio-deep' : 'text-ink')}>{head}</p>
        <TinSign className="animate-slap gap-2 pt-3 text-64">
          <span dir="ltr">{seconds(time)}</span>
          <span className="text-24 text-ink-soft">ثانية</span>
        </TinSign>
        <p className="text-15 text-ink-soft">{sub}</p>
        <p className="text-14 text-ink-faint">{missesLine(misses)}</p>
      </Board>
      <Button size="xl" onClick={onAgain}>
        <RotateCcw />
        مرة ثانية
      </Button>
      <Button size="lg" variant="cream" onClick={onExit}>
        <DoorOpen />
        رجوع
      </Button>
      {friends && <FriendsBoard rows={friends} />}
    </div>
  )
}
