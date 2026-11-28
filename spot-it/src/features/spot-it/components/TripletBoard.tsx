import { Tag } from '@/components/souq/Tag'
import type { BoardProps } from '../lib/board'
import { isUp } from '../lib/board'
import { SpotDisc } from './SpotDisc'

/** The triplet: copper trays laid out in the middle. A thing on three of them is the catch; tap it on any. */
export function TripletBoard({ view, now, canTap, spot, shakeOf }: BoardProps) {
  const seen = view.grid.map((c) => c.id)
  return (
    <div className="flex flex-col items-center gap-2.5">
      <p className="text-center text-14 font-medium text-ink-soft">لگط شي موجود على ثلاث صواني</p>
      <div className="grid w-full grid-cols-3 gap-1.5">
        {view.grid.map((card, i) => (
          <SpotDisc
            key={`${String(i)}-${String(card.id)}`}
            card={card}
            seed={view.seed}
            faceUp={isUp(card, now)}
            tone="grid"
            shake={shakeOf(card.id)}
            label={`صينية ${String(i + 1)}`}
            className="animate-deal"
            dense
            onSpot={
              canTap && isUp(card, now)
                ? (symbol) => {
                    const right = view.grid.filter((c) => isUp(c, now) && c.symbols.includes(symbol)).length >= 3
                    spot({ symbol, seen, card: card.id, right })
                  }
                : undefined
            }
          />
        ))}
      </div>
      <Tag tone="turmeric" className="text-15">{`جمعت ${String(view.count)} صينية`}</Tag>
    </div>
  )
}
