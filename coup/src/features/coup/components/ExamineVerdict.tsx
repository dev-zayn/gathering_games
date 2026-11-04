import { Repeat, Undo2 } from 'lucide-react'
import type { CoupCard } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { CardBack } from './CardBack'
import { CourtCard } from './CourtCard'
import { FlipCard } from './FlipCard'

interface Props {
  card: CoupCard
  of: string
  onDecide: (force: boolean) => void
}

/** The Inquisitor's look: the card turns over for this phone alone, then it stays with its owner or goes back to the court. */
export function ExamineVerdict({ card, of, onDecide }: Props) {
  return (
    <div className="flex animate-lay-down flex-col items-center gap-3">
      <p className="text-17 font-bold text-inquisitor">{`هاي ورقة ${of}`}</p>
      <FlipCard up from={false} delay={0.1} face={<CourtCard role={card.role} size="lg" />} back={<CardBack size="lg" />} />
      <p className="text-12 text-ink-faint">محد غيرك شافها.</p>
      <div className="grid w-full grid-cols-2 gap-2">
        <Button
          variant="outline"
          size="lg"
          onClick={() => {
            onDecide(false)
          }}
        >
          <Undo2 />
          خلّيها عنده
        </Button>
        <Button
          size="lg"
          onClick={() => {
            onDecide(true)
          }}
        >
          <Repeat />
          خلّيه يبدّلها
        </Button>
      </div>
    </div>
  )
}
