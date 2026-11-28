import { signed } from '@shared/data/deck'
import type { UnoView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { CardFace } from '../cards/CardFace'
import { sortHand } from '../lib/cards'

const SHOWN = 8

/** The hand's count: what each player was left holding, its points, and the totals when playing to a target. */
export function ResultRows({ view }: { view: UnoView }) {
  const result = view.result
  if (!result) return null
  const totals = view.options.target > 0
  const rows = [...result.rows].sort((a, b) => (totals ? (view.options.scoring === 'low' ? a.total - b.total : b.total - a.total) : a.points - b.points))
  return (
    <section className="flex animate-rise-in flex-col rounded-card border-2 border-ink bg-cream px-3 py-2 text-ink shadow-hard-lg">
      <p className="pb-1 text-center text-12 text-ink-faint">
        {view.options.scoring === 'low' ? 'نقاط الورق اللي بإيدك · الأقل يفوز' : 'اللي يخلّص ياخذ نقاط ورق الباقين'}
      </p>
      <ol className="flex flex-col">
        {rows.map((row) => (
          <li key={row.id} className={cn('flex min-h-13 items-center gap-2 border-t-2 border-divider py-1.5', row.you && 'rounded-control bg-gold-soft')}>
            <span className="w-20 shrink-0 truncate ps-1 font-display text-17 leading-snug">{row.you ? 'إنت' : row.name}</span>
            <span className="flex min-w-0 flex-1 flex-wrap gap-0.5" dir="ltr">
              {row.cards.length === 0 ? (
                <span className="font-display text-15 text-success">خلّص ورقه</span>
              ) : (
                <>
                  {sortHand(row.cards)
                    .slice(0, SHOWN)
                    .map((card) => (
                      <CardFace key={card.id} card={card} className="w-6" />
                    ))}
                  {row.cards.length > SHOWN && <span className="self-center text-12 text-ink-faint">{signed(row.cards.length - SHOWN)}</span>}
                </>
              )}
            </span>
            <span className="flex shrink-0 flex-col items-end pe-1">
              <span className="font-display text-20 leading-none">{String(row.points)}</span>
              {totals && <span className="text-11 text-ink-faint">{`المجموع ${String(row.total)}`}</span>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
