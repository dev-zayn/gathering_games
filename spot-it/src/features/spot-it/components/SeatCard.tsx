import { Snowflake, WifiOff } from 'lucide-react'
import type { SpotSeat, SpotView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { isUp } from '../lib/board'
import { SpotDisc } from './SpotDisc'

interface Props {
  seat: SpotSeat
  view: SpotView
  now: number
  onSpot?: (symbol: number) => void
  shake: number
}

/** Another player's stall: their tray to match against, their name and count on a tag, frozen or gone. */
export function SeatCard({ seat, view, now, onSpot, shake }: Props) {
  const frozen = seat.frozenUntil > now
  return (
    <div className="relative min-w-0">
      <SpotDisc
        key={seat.top?.id ?? 'none'}
        card={seat.top}
        seed={view.seed}
        faceUp={isUp(seat.top, now)}
        tone="rival"
        shake={shake}
        onSpot={onSpot}
        dense
        label={`صينية ${seat.name}`}
        empty={view.mode === 'potato' ? 'سالم' : undefined}
        className={cn('animate-deal', frozen && 'opacity-55 saturate-50')}
      />
      <span className="absolute bottom-0 start-0 flex max-w-full items-center gap-1 rounded-control border-2 border-ink bg-cream px-2 pt-0.5 font-sign text-14 leading-snug shadow-sticker-sm">
        {!seat.connected && <WifiOff aria-label="طالع" className="size-3.5 shrink-0 text-ink-faint" />}
        {frozen && <Snowflake aria-label="مجمّد" className="size-3.5 shrink-0 text-ice-deep" />}
        <span className="truncate">{seat.name}</span>
        <span dir="ltr" className="shrink-0 text-sumac">
          {String(seat.count)}
        </span>
      </span>
    </div>
  )
}
