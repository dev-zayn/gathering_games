import type { DominoView } from '@shared/protocol'
import type { Shown } from '@shared/shown'
import { cn } from '@/lib/utils'
import { Chip } from '../art'
import { usePicked } from '../fx/pick-store'
import { passed } from '../lib/seats'
import { Clock } from './Clock'
import { statusOf } from './status'

interface Props {
  view: DominoView
  shown: Shown
  busy: boolean
  /** The seat whose hand is under the thumb. */
  seat: number
  tone: number
  clockOffset: number
}

/** Over the hand: this seat's chip, name and score, and a line saying what happens now. */
export function HomeBar({ view, shown, busy, seat, tone, clockOffset }: Props) {
  const s = view.seats[seat]
  const picked = usePicked()
  const status = statusOf(view, shown, busy, seat, picked !== null)
  const onTurn = view.phase === 'play' && (busy ? shown.turn : view.turn) === seat
  return (
    <div className={cn('relative flex min-h-11 items-center gap-2 rounded-card border-2 wood-face px-2.5 py-1 shadow-slab', onTurn ? 'border-gold' : 'border-hairline')}>
      <Chip tone={tone} pips={seat + 1} className="size-7 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-12 leading-tight text-ink-soft">{passed(view) || s?.name === 'أنت' ? (s?.name ?? '') : `${s?.name ?? ''} · أنت`}</p>
        <p role="status" aria-live="polite" className={cn('truncate font-deed text-15 leading-snug', status.mine ? 'text-gold-lit' : 'text-ink')}>
          {status.text}
        </p>
      </div>
      {shown.knocks[seat] && <span className="rounded-full border border-paper-ink/40 paper-face px-2 text-11 font-bold">دق!</span>}
      <span className="flex flex-col items-center leading-none">
        <span className="font-num text-20 font-bold text-gold-lit tabular-nums">{shown.scores[seat] ?? 0}</span>
        <span className="text-9 text-ink-faint">نقطة</span>
      </span>
      {onTurn && !busy && view.deadline !== null && <Clock key={view.deadline} deadline={view.deadline} clockOffset={clockOffset} />}
    </div>
  )
}
