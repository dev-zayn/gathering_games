import { Bot, Handshake, WifiOff } from 'lucide-react'
import { LEVEL_NAMES } from '@shared/domino'
import type { SeatView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Chip } from '../art'
import { BORDER } from '../lib/seats'
import { Backs } from './Backs'
import { Clock } from './Clock'

interface Props {
  seat: SeatView
  index: number
  tone: number
  count: number
  score: number
  knocked: boolean
  onTurn: boolean
  /** This phone's partner, in a game of teams. */
  partner: boolean
  deadline: number | null
  clockOffset: number
}

/** A seat across the table: its chip and name, its tiles face down, its score, a knock when it had none. */
export function SeatPlate({ seat, index, tone, count, score, knocked, onTurn, partner, deadline, clockOffset }: Props) {
  return (
    <div
      data-plate={index}
      className={cn(
        'relative flex min-w-0 flex-1 flex-col gap-0.5 rounded-card border-2 wood-face px-2 py-1.5 shadow-slab transition-colors',
        onTurn ? cn(BORDER[tone % 4], 'animate-bob') : 'border-hairline',
      )}
    >
      <p className="flex min-w-0 items-center gap-1 text-13 leading-tight font-semibold text-ink">
        <Chip tone={tone} pips={index + 1} className="size-5 shrink-0" />
        <span className="truncate">{seat.name}</span>
        {seat.bot && <Bot aria-label={`الكمبيوتر، ${LEVEL_NAMES[seat.bot]}`} className="size-3.5 shrink-0 text-ink-soft" />}
        {partner && <Handshake aria-label="شريكك" className="size-3.5 shrink-0 text-turquoise-lit" />}
        {!seat.connected && <WifiOff aria-label="غير متصل" className="size-3.5 shrink-0 text-crimson-lit" />}
      </p>
      <div className="flex items-center justify-between gap-1">
        <Backs count={count} />
        <span className="font-num text-15 font-bold text-gold-lit tabular-nums" aria-label={`النقاط ${String(score)}`}>
          {score}
        </span>
      </div>
      {knocked && (
        <span className="absolute -top-2 start-2 animate-lay-down rounded-full border border-paper-ink/40 paper-face px-1.5 text-10 leading-4 font-bold">
          دق!
        </span>
      )}
      {onTurn && deadline !== null && <Clock key={deadline} deadline={deadline} clockOffset={clockOffset} />}
    </div>
  )
}
