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
    <div className="flex flex-col items-center gap-2">
      <Tag className="text-15">{view.mode === 'well' ? 'البير' : 'صينية النص'}</Tag>
      <div key={center?.id ?? 'none'} className="w-full max-w-60 animate-deal short:max-w-46">
        <SpotDisc
          card={center}
          seed={view.seed}
          faceUp={isUp(center, now)}
          shake={shakeOf(center?.id)}
          onSpot={live ? tap(center.id) : undefined}
          label="صينية النص"
          empty="خلص الكوم"
        />
      </div>
      <div className="w-full max-w-60 short:max-w-46">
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
      </div>
      <Tag tone="turmeric" className="text-15">
        {view.mode === 'well' ? 'صينيتك، باقي' : 'برجك'}
        <span dir="ltr" className="text-sumac">
          {String(view.count)}
        </span>
      </Tag>
    </div>
  )
}
