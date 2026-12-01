import type { Good } from '@shared/run/types'
import { ITEMS, SEALS } from '@shared/run'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { ItemArt } from '../art/items'
import { Coin } from '../art/props'
import { SealArt } from '../art/seals'
import { bidi } from '../lib/format'

const RARITY: Record<string, { label: string; tone: string }> = {
  common: { label: 'عادي', tone: 'text-ink-soft' },
  uncommon: { label: 'نادر', tone: 'text-turquoise-lit' },
  rare: { label: 'نفيس', tone: 'text-gold-lit' },
}

interface Props {
  good: Good | null
  stall: number
  silver: number
  /** No room left for it (five seals, two items). */
  full: boolean
  busy: boolean
}

/** One stall of the bazaar: the good on a clay stand, what it does, and its price. */
export function Stall({ good, stall, silver, full, busy }: Props) {
  if (!good) {
    return <li className="grid min-h-52 place-items-center rounded-card border-2 border-dashed border-hairline-strong text-13 text-ink-faint">انباع</li>
  }
  const seal = good.kind === 'seal' ? SEALS[good.id] : null
  const item = good.kind === 'item' ? ITEMS[good.id] : null
  const name = seal?.name ?? item?.name ?? ''
  const text = seal?.text ?? item?.text ?? ''
  const tag = seal ? RARITY[seal.rarity] : { label: item?.kind === 'tablet' ? 'لوح نجوم' : 'فال', tone: 'text-clay-lit' }
  const poor = silver < good.price
  return (
    <li className="flex min-h-52 flex-col items-center gap-1 rounded-card border-2 border-gold-deep/70 wood-face p-2 text-center shadow-slab">
      <span className="grid size-20 place-items-center">
        {good.kind === 'seal' ? <SealArt id={good.id} className="size-20" /> : <ItemArt id={good.id} className="size-18" />}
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
        {full ? 'ماكو مكان' : (
          <>
            <Coin className="size-5" />
            {String(good.price)}
          </>
        )}
      </Button>
    </li>
  )
}
