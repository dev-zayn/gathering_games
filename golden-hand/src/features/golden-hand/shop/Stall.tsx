import type { Good } from '@shared/run/types'
import { ITEMS, CHARMS } from '@shared/run'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { ItemArt } from '../art/items'
import { Chip } from '../art/props'
import { CharmArt } from '../art/charms'
import { bidi } from '../lib/format'

const RARITY: Record<string, { label: string; tone: string }> = {
  common: { label: 'عادي', tone: 'text-ink-soft' },
  uncommon: { label: 'نادر', tone: 'text-turquoise-lit' },
  rare: { label: 'نفيس', tone: 'text-gold-lit' },
}

interface Props {
  good: Good | null
  stall: number
  money: number
  /** No room left for it (five charms, two items). */
  full: boolean
  busy: boolean
}

/** One stall of the shop: the good on a lacquer stand, what it does, and its price. */
export function Stall({ good, stall, money, full, busy }: Props) {
  if (!good) {
    return <li className="grid min-h-52 place-items-center rounded-card border-2 border-dashed border-hairline-strong text-13 text-ink-faint">بِيع</li>
  }
  const charm = good.kind === 'charm' ? CHARMS[good.id] : null
  const item = good.kind === 'item' ? ITEMS[good.id] : null
  const name = charm?.name ?? item?.name ?? ''
  const text = charm?.text ?? item?.text ?? ''
  const tag = charm ? RARITY[charm.rarity] : { label: item?.kind === 'ticket' ? 'تذكرة' : 'خدعة', tone: 'text-clay-lit' }
  const poor = money < good.price
  return (
    <li className="flex min-h-52 flex-col items-center gap-1 rounded-card border-2 border-gold-deep/70 wood-face p-2 text-center shadow-slab">
      <span className="grid size-20 place-items-center">
        {good.kind === 'charm' ? <CharmArt id={good.id} className="size-20" /> : <ItemArt id={good.id} className="size-18" />}
      </span>
      <span className="font-decree text-17 leading-tight text-ink">{name}</span>
      <span className={cn('text-10 font-bold', tag?.tone)}>{tag?.label}</span>
      <span className="min-h-8 flex-1 text-12 leading-snug text-ink-soft">{bidi(text)}</span>
      <Button
        size="sm"
        disabled={busy || poor || full}
        onClick={() => {
          realtime.act({ type: 'buy', stall })
        }}
        className="mt-1 h-10 w-full rounded-button font-num text-16 font-bold shadow-key"
      >
        {full ? 'لا مكان' : (
          <>
            <Chip className="size-5" />
            {String(good.price)}
          </>
        )}
      </Button>
    </li>
  )
}
