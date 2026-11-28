import { WifiOff } from 'lucide-react'
import type { UnoSeat } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { anchor } from '../fx/anchors'

interface Props {
  seat: UnoSeat
  /** Their move: a gold ring, a bob, the seconds left. */
  moving: boolean
  secs: number
  /** Points so far, when hands are dealt to a target. */
  total: number | null
  /** They are down to one without saying it, and you may catch them. */
  canCatch: boolean
  onCatch: () => void
}

/** Another player at the table: their initial, how many cards they hold, and what they owe the table. */
export function SeatPod({ seat, moving, secs, total, canCatch, onCatch }: Props) {
  return (
    <li aria-current={moving ? 'true' : undefined} className={cn('relative flex w-17 flex-col items-center gap-1', !seat.connected && 'opacity-55')}>
      <div ref={anchor(`seat:${seat.id}`)} className={cn('relative', moving && 'animate-bob')}>
        <span
          className={cn(
            'grid size-13 place-items-center rounded-full border-2 border-ink bg-cream font-display text-28 leading-none text-ink shadow-hard short:size-11 short:text-24',
            moving && 'ring-4 ring-gold ring-offset-2 ring-offset-table',
          )}
        >
          {seat.name.slice(0, 1)}
        </span>
        <span className="absolute -end-2.5 -bottom-1.5 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-ink bg-suit-wild px-1 font-display text-15 leading-none text-chalk">
          {String(seat.count)}
        </span>
        {moving && (
          <span dir="ltr" className="absolute -start-2.5 -bottom-1.5 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-ink bg-gold px-1 font-display text-14 leading-none text-ink">
            {String(secs)}
          </span>
        )}
        {seat.called && (
          <span key="called" className="absolute -top-5 left-1/2 -translate-x-1/2 animate-shout rounded-full border-2 border-ink bg-gold px-2 pt-0.5 font-display text-14 leading-tight whitespace-nowrap text-ink shadow-hard">
            وحدة!
          </span>
        )}
      </div>
      <span className="flex w-full items-center justify-center gap-1 text-12 font-semibold text-chalk">
        {!seat.connected && <WifiOff aria-label="طالع" className="size-3 shrink-0" />}
        <span className="truncate">{seat.name}</span>
      </span>
      {total !== null && <span className="-mt-1 text-10 font-semibold text-chalk-faint">{`${String(total)} نقطة`}</span>}
      {canCatch && (
        <Button variant="red" size="sm" className="h-9 animate-pop px-2 text-14" onClick={onCatch}>
          مسكته!
        </Button>
      )}
    </li>
  )
}
