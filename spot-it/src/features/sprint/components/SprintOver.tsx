import { DoorOpen, RotateCcw } from 'lucide-react'
import { GameScreen } from '@/components/game/GameScreen'
import { PixelTag } from '@/components/game/PixelTag'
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

/** The twenty cleared: the time against the phone's best, the way on, and the friends' board when it arrives. */
export function SprintOver({ end, friends, onAgain, onExit }: Props) {
  const { time, previous, newBest, misses } = end
  const record = newBest && previous !== null
  const head = previous === null ? 'أول وقت إلك!' : newBest ? 'رقم جديد! 🏆' : 'ما كسرت رقمك'
  const sub =
    previous === null
      ? 'هسه حاول تكسره'
      : newBest
        ? `كان أحسن وقت إلك ${seconds(previous)} ثانية`
        : `أحسن وقت إلك ${seconds(previous)} ثانية`

  return (
    <div className="flex flex-col gap-3">
      <GameScreen tone="coin" className="min-h-56">
        <PixelTag className={cn('text-coin', record && 'animate-blink')}>{record ? 'NEW RECORD!' : 'FINISH'}</PixelTag>
        <p className="flex items-baseline gap-2">
          <span dir="ltr" className="animate-celebrate font-pixel text-40 text-coin glow-text">
            {seconds(time)}
          </span>
          <span className="font-display text-15 font-bold text-ink-soft">ثانية</span>
        </p>
        <p className={cn('font-display text-18 font-extrabold', newBest ? 'text-success' : 'text-ink')}>{head}</p>
        <p className="text-14 text-ink-soft">{sub}</p>
        <p className="text-14 text-ink-faint">{missesLine(misses)}</p>
      </GameScreen>
      <Button size="xl" onClick={onAgain}>
        <RotateCcw />
        مرة ثانية
      </Button>
      <Button size="lg" variant="outline" onClick={onExit}>
        <DoorOpen />
        رجوع
      </Button>
      {friends && <FriendsBoard rows={friends} />}
    </div>
  )
}
