import { Tag } from '@/components/souq/Tag'
import type { BoardProps } from '../lib/board'
import { isUp, shared } from '../lib/board'
import { SpotDisc } from './SpotDisc'

/**
 * The tower and the well: the middle tray over yours. The one thing they
 * share is the catch; tap it on either tray.
 */
export function PairBoard({ view, now, canTap, spot, shakeOf }: BoardProps) {
  const { center, mine } = view
  const live = canTap && isUp(center, now) && isUp(mine, now)
  const tap = (card: number) => (symbol: number) => {
    if (!center || !mine) return
    spot({ symbol, seen: [center.id, mine.id], card, right: shared(center, mine, symbol) })
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div key={center?.id ?? 'none'} className="tray-half relative animate-deal">
        <SpotDisc
          card={center}
          seed={view.seed}
          faceUp={isUp(center, now)}
          shake={shakeOf(center?.id)}
          onSpot={live ? tap(center.id) : undefined}
          label="صينية النص"
          empty="خلص الكوم"
        />
        <Tag className="absolute top-0 start-0 text-15">{view.mode === 'well' ? 'البير' : 'صينية النص'}</Tag>
      </div>
      <div className="tray-half relative">
        <SpotDisc
          card={mine}
          seed={view.seed}
          faceUp={isUp(mine, now)}
          tone="mine"
          shake={shakeOf(mine?.id)}
          onSpot={live ? tap(mine.id) : undefined}
          label="صينيتك"
          empty={view.dealt ? 'خلصت صوانيك!' : 'تتفرج هالجولة'}
        />
        <Tag tone="turmeric" className="absolute bottom-0 start-0 text-15">
          {view.mode === 'well' ? 'باقي' : 'برجك'}
          <span dir="ltr" className="text-sumac">
            {String(view.count)}
          </span>
        </Tag>
      </div>
    </div>
  )
}
