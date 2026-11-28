import { Tag } from '@/components/souq/Tag'
import { cn } from '@/lib/utils'
import type { BoardProps } from '../lib/board'
import { isUp, shared } from '../lib/board'
import { SeatCard } from './SeatCard'
import { SpotDisc } from './SpotDisc'

/**
 * The hot potato and the poisoned gift: your tray (the potato) or the middle
 * tray (the gift) over everyone else's. The catch is a thing it shares with
 * another player's tray: tap it on THEIR tray, and the cards go to them.
 */
export function FaceOffBoard({ view, now, canTap, spot, shakeOf }: BoardProps) {
  const potato = view.mode === 'potato'
  const main = potato ? view.mine : view.center
  const live = canTap && isUp(main, now)
  // One rival: a duel, two trays as big as a pair's. Up to four in pairs; more in threes.
  const duel = view.seats.length === 1
  const cols = duel ? 'tray-half grid-cols-1' : view.seats.length <= 4 ? 'w-full grid-cols-2' : 'w-full grid-cols-3'

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div key={main?.id ?? 'none'} className={cn('relative animate-deal', duel ? 'tray-half' : 'tray-third')}>
        <SpotDisc
          card={main}
          seed={view.seed}
          faceUp={isUp(main, now)}
          tone={potato ? 'mine' : 'pile'}
          shake={shakeOf(main?.id)}
          label={potato ? 'صينيتك' : 'صينية النص'}
          empty={potato ? (view.dealt ? 'إنت سالم هالجولة، تفرّج' : 'تتفرج هالجولة') : 'خلص الكوم'}
        />
        <Tag tone={potato ? 'turmeric' : 'sumac'} className="absolute bottom-0 start-0 text-15">
          {potato ? 'بإيدك' : 'مسموم عندك'}
          <span dir="ltr" className={potato ? 'text-sumac' : 'text-cream'}>
            {String(view.count)}
          </span>
        </Tag>
      </div>
      <p className="text-center text-14 font-medium text-ink-soft">
        {potato ? 'لگط الشي على صينية غيرك وانطيه صوانيك' : 'لگط الشي على صينية واحد، والهدية تروح له'}
      </p>
      <div className={cn('grid gap-x-3 gap-y-3', cols)}>
        {view.seats.map((seat) => (
          <SeatCard
            key={seat.id}
            seat={seat}
            view={view}
            now={now}
            shake={shakeOf(seat.top?.id)}
            onSpot={
              live && isUp(seat.top, now)
                ? (symbol) => {
                    const theirs = seat.top
                    if (!theirs) return
                    spot({ symbol, target: seat.id, seen: [main.id, theirs.id], card: theirs.id, right: shared(main, theirs, symbol) })
                  }
                : undefined
            }
          />
        ))}
      </div>
    </div>
  )
}
