import { CARD_COUNTS, type CardCount } from '@shared/protocol'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { showStore, useShowOptions } from '../show-store'

const WORDS: Record<CardCount, [string, string]> = {
  5: ['5', 'سريعة'],
  10: ['10', 'عادية'],
  20: ['20', 'طويلة'],
  0: ['∞', 'لحد ما نشبع'],
}

/** How many cards the host's round plays, as four tiles: the last one never ends until the host does. */
export function CardsPicker() {
  const { cards } = useShowOptions()
  return (
    <ToggleGroup
      type="single"
      variant="tile"
      size="tall"
      value={String(cards)}
      onValueChange={(v) => {
        const n = Number(v)
        const picked = CARD_COUNTS.find((c) => c === n)
        if (v && picked !== undefined) showStore.set({ cards: picked })
      }}
      className="grid w-full grid-cols-4 gap-2"
    >
      {CARD_COUNTS.map((n) => (
        <ToggleGroupItem key={n} value={String(n)} aria-label={n === 0 ? 'بلا عدد' : `${String(n)} بطاقات`}>
          <span className="font-display text-24 leading-none">{WORDS[n][0]}</span>
          <span className="text-11 font-medium">{WORDS[n][1]}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
