import { ArrowDownUp, Hand as HandIcon, Trash2 } from 'lucide-react'
import type { RunView } from '@shared/protocol'
import type { Card } from '@shared/run/types'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { keeperNow } from '../lib/run'
import { sortHand } from '../lib/sort'
import { patchPrefs, usePrefs } from './prefs-store'
import { selection, usePicked } from './selection-store'

interface Props {
  run: RunView
  hand: readonly number[]
  cards: Readonly<Record<number, Card>>
  /** The screen has caught up and the trial takes moves. */
  open: boolean
}

/** Under the hand: throw the lifted cards, sort the hand, play them. */
export function Keys({ run, hand, cards, open }: Props) {
  const picked = usePicked()
  const { sort } = usePrefs()
  const five = keeperNow(run) === 'ereshkigal'
  const n = picked.length
  const canPlay = open && n > 0 && (!five || n === 5)
  const canThrow = open && n > 0 && run.discards > 0
  // The lifted cards go in the hand's order: that is the order they score in.
  const ordered = () => hand.filter((id) => picked.includes(id))
  return (
    <div className="grid grid-cols-[1fr_auto_1.4fr] gap-2">
      <Button
        size="lg"
        variant="outline"
        disabled={!canThrow}
        onClick={() => {
          realtime.act({ type: 'discard', cards: ordered() })
          selection.clear()
        }}
        className="h-13 rounded-sheet border-2 border-clay-deep clay-face font-decree text-18 text-paper-lit shadow-key active:translate-y-0.5 active:shadow-key-pressed disabled:opacity-45"
      >
        <Trash2 />
        ارمِ
      </Button>
      <Button
        size="icon"
        variant="outline"
        aria-label={sort === 'rank' ? 'رتّب باللون' : 'رتّب بالرقم'}
        disabled={!open}
        onClick={() => {
          const next = sort === 'rank' ? 'suit' : 'rank'
          patchPrefs({ sort: next })
          realtime.act({ type: 'order', hand: sortHand(hand, cards, next) })
        }}
        className="size-13 rounded-full border-2 border-gold-deep wood-face text-gold-lit shadow-key"
      >
        <ArrowDownUp />
      </Button>
      <Button
        size="lg"
        disabled={!canPlay}
        onClick={() => {
          realtime.act({ type: 'play', cards: ordered() })
          selection.clear()
        }}
        className="h-13 rounded-sheet border-2 border-paper-ink font-decree text-22 shadow-key active:translate-y-0.5 active:shadow-key-pressed"
      >
        <HandIcon />
        {five && n !== 5 ? 'لازم 5' : 'العب'}
      </Button>
    </div>
  )
}
