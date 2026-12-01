import { useState } from 'react'
import type { RunView } from '@shared/protocol'
import { ITEMS } from '@shared/run'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { CardFace } from '../art/cards'
import { ItemArt } from '../art/items'
import { Chip } from '../art/props'
import { useShown } from '../fx/shown-store'
import { bidi } from '../lib/format'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

/**
 * A ticket or an trick held: what it does, and its use. An trick that changes cards
 * shows the hand inside the sheet to choose them from (only in a trial).
 */
export function ItemSheet({ run, uid, busy }: { run: RunView; uid: number; busy: boolean }) {
  const shown = useShown()
  const [chosen, setChosen] = useState<number[]>([])
  const owned = run.items.find((it) => it.uid === uid)
  if (!owned) return null
  const info = ITEMS[owned.id]
  const [min, max] = info.cards
  const needsCards = max > 0
  const canPick = needsCards && run.stage === 'trial'
  const ready = !busy && (!needsCards || (canPick && chosen.length >= min && chosen.length <= max))
  const toggle = (id: number) => {
    setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length < max ? [...c, id] : c))
  }
  return (
    <SlabSheet
      title={info.name}
      onClose={sheets.close}
      footer={
        <div className="flex gap-2">
          <Button
            size="lg"
            variant="outline"
            disabled={busy}
            onClick={() => {
              realtime.act({ type: 'sell', uid })
              sheets.close()
            }}
          >
            بِعه
            <Chip className="size-5" />1
          </Button>
          <Button
            size="lg"
            disabled={!ready}
            className="flex-1 font-decree text-18"
            onClick={() => {
              realtime.act(needsCards ? { type: 'use', item: uid, cards: chosen } : { type: 'use', item: uid })
              sheets.close()
            }}
          >
            {needsCards && !canPick ? 'يعمل أثناء الطاولة فقط' : 'استخدمه'}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-2 p-4 text-center">
        <ItemArt id={owned.id} className="size-24" />
        <p className="font-deed text-20 leading-snug">{bidi(info.text)}</p>
        {canPick && (
          <>
            <p className="text-13 font-semibold text-paper-soft">{min === max ? `اختر ${String(max)} من يدك` : `اختر من ${String(min)} إلى ${String(max)} من يدك`}</p>
            <div dir="ltr" className="flex flex-wrap justify-center gap-1">
              {shown.hand.map((id) => {
                const c = shown.cards[id]
                if (!c) return null
                const on = chosen.includes(id)
                return (
                  <button key={id} type="button" aria-pressed={on} onClick={() => { toggle(id) }} className={cn('w-11 cursor-pointer rounded-court transition-transform', on && '-translate-y-1.5 ring-3 ring-turquoise')}>
                    <CardFace rank={c.rank} suit={c.suit} finish={c.finish ?? undefined} className="w-full" />
                  </button>
                )
              })}
            </div>
          </>
        )}
      </div>
    </SlabSheet>
  )
}
