import { Check, Crosshair, Crown as CrownIcon, Ellipsis, WifiOff } from 'lucide-react'
import type { CoupSeat, CoupView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { CardBack } from './CardBack'
import { CoinCount } from './CoinCount'
import { CourtCard } from './CourtCard'
import { FlipCard } from './FlipCard'

interface Props {
  seat: CoupSeat
  view: CoupView
}

/** What the table waits on this seat for, in a word: answering, let it go, the target. */
function mark(seat: CoupSeat, view: CoupView): { icon: typeof Check; text: string; tone: string } | null {
  const c = view.claim
  if (!c || seat.out) return null
  if (c.waiting.includes(seat.id)) return { icon: Ellipsis, text: 'يفكّر', tone: 'text-gold-lit animate-breathe' }
  if (c.passed.includes(seat.id)) return { icon: Check, text: 'خلّاه', tone: 'text-jade' }
  if (c.target === seat.id) return { icon: Crosshair, text: 'الهدف', tone: 'text-crimson-lit' }
  return null
}

/**
 * Another player at the table: name, purse, the two cards (face down
 * while they hold them, face up once lost), the turn's gold edge, what the
 * table waits on them for, and «منفي» stamped across once they are out.
 */
export function SeatTile({ seat, view }: Props) {
  const turn = view.turn === seat.id && view.phase !== 'between' && view.phase !== 'over'
  const note = mark(seat, view)
  const Icon = note?.icon
  return (
    <section
      data-fx={`seat:${seat.id}`}
      aria-label={seat.name}
      className={cn(
        'relative flex min-w-0 flex-col gap-1.5 overflow-hidden rounded-card border bg-velvet px-2 pt-2 pb-1.5 shadow-slab transition-colors',
        turn ? 'border-gold/60' : 'border-hairline',
        seat.out && 'opacity-60',
      )}
    >
      {turn && <span aria-hidden className="pointer-events-none absolute inset-x-4 top-0 h-0.5 animate-lamp rounded-full gold-face" />}
      <p className="flex min-w-0 items-center gap-1 text-13 font-semibold text-ink">
        <span className="truncate">{seat.name}</span>
        {!seat.connected && <WifiOff aria-label="مو متصل" className="size-3 shrink-0 text-crimson-lit" />}
        {view.options.wins > 1 &&
          Array.from({ length: seat.wins }, (_, i) => <CrownIcon key={`win-${String(i)}`} aria-hidden className="size-3 shrink-0 text-gold" />)}
      </p>
      <div className="flex items-end justify-between gap-1">
        <div className="flex gap-1">
          {Array.from({ length: seat.hidden }, (_, i) => (
            <CardBack key={`back-${String(i)}`} size="sm" />
          ))}
          {seat.lost.map((role, i) => (
            <FlipCard
              key={`lost-${String(i)}-${role}`}
              up
              from={false}
              face={<CourtCard role={role} size="sm" dead />}
              back={<CardBack size="sm" />}
            />
          ))}
        </div>
        <CoinCount data-fx={`purse:${seat.id}`} coins={seat.coins} />
      </div>
      <p className={cn('flex h-4 items-center gap-1 text-11 font-medium', note?.tone)}>
        {Icon && <Icon aria-hidden className="size-3" />}
        {note?.text}
      </p>
      {seat.out && (
        <span aria-hidden className="absolute inset-0 grid place-items-center">
          <span className="animate-stamp-stay -rotate-12 rounded-control border-2 border-crimson-lit px-2 font-decree text-20 font-bold text-crimson-lit">منفي</span>
        </span>
      )}
    </section>
  )
}
