import { ArrowRight, RotateCcw } from 'lucide-react'
import { GameScreen } from '@/components/game/GameScreen'
import { PixelTag } from '@/components/game/PixelTag'
import { Button } from '@/components/ui/button'
import type { SoloScore } from '@/lib/solo-run'
import { cn } from '@/lib/utils'

interface Props {
  score: SoloScore
  onAgain: () => void
  onBack: () => void
}

/** How the run compares with this phone's best average before it. */
function hiLine({ previous, record }: SoloScore): string {
  if (previous === undefined) return 'هذا أول رقم إلك، حاول تكسره'
  if (record) return `كسرت رقمك! كان ${String(previous)}ms`
  return `أحسن معدّل إلك ${String(previous)}ms، بعدك ما كسرته`
}

/** The run's score: the average of the five, the fastest, the «HI», and the way to play again. */
export function SoloOver({ score, onAgain, onBack }: Props) {
  const beat = score.record && score.previous !== undefined
  return (
    <div className="flex flex-col gap-3">
      <GameScreen tone="coin" className="min-h-56">
        <PixelTag className={cn('text-coin', beat && 'animate-blink')}>{beat ? 'NEW RECORD!' : 'AVERAGE'}</PixelTag>
        <p className="text-14 text-ink-soft">معدّل الخمس إشارات</p>
        <p className="animate-count-slam font-display text-56 font-extrabold text-coin glow-text">{`${String(score.average)}ms`}</p>
        <p className="font-display text-15 font-bold text-ink">{`أسرع وحدة: ${String(score.best)}ms`}</p>
        <p className={cn('text-14', beat ? 'font-semibold text-success' : 'text-ink-soft')}>{hiLine(score)}</p>
      </GameScreen>
      <Button size="xl" onClick={onAgain}>
        <RotateCcw />
        مرة ثانية
      </Button>
      <Button variant="outline" onClick={onBack}>
        <ArrowRight />
        رجوع
      </Button>
    </div>
  )
}
