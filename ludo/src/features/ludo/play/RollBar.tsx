import { m } from 'framer-motion'
import { COLOUR_NAMES } from '@shared/ludo'
import type { LudoView } from '@shared/protocol'
import type { Shown } from '@shared/shown'
import { Button } from '@/components/ui/button'
import { haptic } from '@/lib/miniapp'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { Die, Pawn } from '../art'
import { FACE, ON_FACE, passed, seatName } from '../lib/seats'

/**
 * The bar under the board, where the thumb is: the die to throw when the roll is this
 * phone's, a word to pick a pawn when the move is, and whose turn it is otherwise.
 */
export function RollBar({ view, shown, busy }: { view: LudoView; shown: Shown; busy: boolean }) {
  if (view.phase === 'over' || view.you === null) return <div className="h-16" />
  const turn = busy ? shown.turn : view.turn
  const seat = view.seats[turn]
  const colour = seat?.colour ?? 0
  const many = passed(view)
  if (!busy && view.can.roll) {
    return (
      <m.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 520, damping: 26 }}>
        <Button
          size="xl"
          onClick={() => {
            haptic('medium')
            realtime.act({ type: 'roll' })
          }}
          className={cn('h-16 w-full gap-3 rounded-sheet border-3 border-paper-ink font-decree text-24', many && cn(FACE[colour], ON_FACE[colour]))}
        >
          <Die value={view.dice[turn] ?? 6} className="size-10 animate-wiggle" />
          {many ? `${COLOUR_NAMES[colour]}: ارمِ النرد` : 'ارمِ النرد'}
        </Button>
      </m.div>
    )
  }
  if (!busy && view.can.move.length > 0) {
    return (
      <p className="flex h-16 items-center justify-center gap-3 rounded-sheet paper-face font-decree text-20 shadow-court">
        <Die value={view.die} className="size-10" />
        اختر حجرًا لتحريكه
      </p>
    )
  }
  return (
    <p className="flex h-16 items-center justify-center gap-2 text-16 font-semibold text-ink-soft">
      {seat && turn >= 0 && <Pawn colour={colour} className="size-8" />}
      {seat && turn >= 0 ? (view.mine.includes(turn) && !many ? 'دورك' : `دور ${seatName(seat)}`) : ''}
    </p>
  )
}
