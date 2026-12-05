import { Bot, WifiOff } from 'lucide-react'
import { HOME, LEVEL_NAMES, PLACE_NAMES } from '@shared/ludo'
import type { SeatView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Pawn } from '../art'
import { BORDER, seatName } from '../lib/seats'
import { Clock } from './Clock'
import { PlateDie } from './PlateDie'

interface Props {
  seat: SeatView
  index: number
  /** Its pawns as this phone shows them, its last roll. */
  pawns: readonly number[]
  die: number | null
  onTurn: boolean
  /** Played on this phone. */
  mine: boolean
  /** Its place, once shown. */
  place: number | null
  out: boolean
  deadline: number | null
  clockOffset: number
  /** The die on the board's side: the plates below the board mirror the ones above. */
  flip: boolean
}

/** A seat's plate by its corner: its colour's pawn, its name, its pawns home, its die. */
export function SeatPlate({ seat, index, pawns, die, onTurn, mine, place, out, deadline, clockOffset, flip }: Props) {
  const home = pawns.filter((p) => p >= HOME).length
  const note = place !== null ? `المركز ${PLACE_NAMES[place - 1] ?? ''}` : out ? 'غادر اللعبة' : `${String(home)} من 4 في البيت`
  return (
    <div
      data-plate={index}
      dir="rtl"
      className={cn(
        'relative flex h-14 min-w-0 items-center gap-1.5 rounded-card border-2 wood-face px-1.5 shadow-slab transition-colors',
        onTurn ? cn(BORDER[seat.colour], 'animate-bob') : 'border-hairline',
        (out || place !== null) && 'opacity-70',
        flip && 'flex-row-reverse',
      )}
    >
      <Pawn colour={seat.colour} className="size-7 shrink-0" />
      <div className={cn('flex min-w-0 flex-1 flex-col', flip && 'items-end text-end')}>
        <p className={cn('flex max-w-full items-center gap-1 font-decree text-15 leading-tight', mine ? 'text-gold-lit' : 'text-ink')}>
          <span className="truncate">{seatName(seat)}</span>
          {seat.bot && <Bot aria-label={`الكمبيوتر، ${LEVEL_NAMES[seat.bot]}`} className="size-3.5 shrink-0 text-ink-soft" />}
          {!seat.connected && <WifiOff aria-label="غير متصل" className="size-3.5 shrink-0 text-crimson-lit" />}
        </p>
        <p className="truncate text-11 text-ink-soft">{note}</p>
      </div>
      <PlateDie seat={index} value={die} onTurn={onTurn} />
      {onTurn && deadline !== null && <Clock key={deadline} deadline={deadline} clockOffset={clockOffset} />}
    </div>
  )
}
