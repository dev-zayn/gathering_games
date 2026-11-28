import { Tag } from '@/components/game/Tag'
import type { BoardProps } from '../lib/board'
import { isUp, shared } from '../lib/board'
import { SpotDisc } from './SpotDisc'

/**
 * The tower and the well: the middle card over yours. The one symbol they
 * share is the catch; tap it on either card.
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
          label="ورقة النص"
          empty="خلص الكوم"
        />
        <Tag tone="coin" className="absolute top-0 start-0">{view.mode === 'well' ? 'البير' : 'ورقة النص'}</Tag>
      </div>
      <div className="tray-half relative">
        <SpotDisc
          card={mine}
          seed={view.seed}
          faceUp={isUp(mine, now)}
          tone="mine"
          shake={shakeOf(mine?.id)}
          onSpot={live ? tap(mine.id) : undefined}
          label="ورقتك"
          empty={view.dealt ? 'خلص ورقك!' : 'تتفرج هالجولة'}
        />
        <Tag tone="neon" className="absolute bottom-0 start-0">
          {view.mode === 'well' ? 'باقي' : 'برجك'}
          <span dir="ltr" className="font-pixel text-9 text-coin">
            {String(view.count)}
          </span>
        </Tag>
      </div>
    </div>
  )
}
