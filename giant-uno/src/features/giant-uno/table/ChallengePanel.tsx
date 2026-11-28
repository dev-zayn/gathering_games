import { Layers, Swords } from 'lucide-react'
import { COLOR_NAMES, signed } from '@shared/data/deck'
import type { UnoColor } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { SUIT_TEXT } from '../lib/cards'
import { TablePanel } from './TablePanel'

interface Props {
  by: string
  /** The colour the Draw Four was played on: fair only if they held none of it. */
  over: UnoColor
  secs: number
  act: (action: Record<string, unknown>) => void
}

/** A Wild Draw Four on you: take the four, or bet they held the colour. */
export function ChallengePanel({ by, over, secs, act }: Props) {
  const color = COLOR_NAMES[over]
  return (
    <TablePanel title={`${by} لعب عليك ${signed(4)}!`}>
      <p className="text-15 leading-relaxed text-ink-soft">
        {`الـ${signed(4)}`} ينلعب بس إذا ما عنده <span className={cn('font-bold', SUIT_TEXT[over])}>{color}</span>. تتحدّاه؟ إذا طلع عنده{' '}
        {color} هو يسحب 4 وإنت تلعب. وإذا ما عنده، تسحب 6 ويروح دورك.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="cream"
          size="lg"
          onClick={() => {
            act({ type: 'accept' })
          }}
        >
          <Layers />
          اسحب 4
        </Button>
        <Button
          variant="red"
          size="lg"
          onClick={() => {
            act({ type: 'challenge' })
          }}
        >
          <Swords />
          اتحدّاه
        </Button>
      </div>
      <p className="text-center text-13 text-ink-faint">{`إذا ما قرّرت خلال ${String(secs)} ثانية تسحب 4`}</p>
    </TablePanel>
  )
}
