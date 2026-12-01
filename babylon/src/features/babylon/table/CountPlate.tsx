import { HANDS } from '@shared/run'
import type { RunView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { useShown } from '../fx/shown-store'
import { mult, num } from '../lib/format'
import { previewOf } from '../lib/preview'
import { cardsOf } from '../lib/run'
import { usePicked } from './selection-store'

const BOX = 'grid h-12 min-w-0 flex-1 place-items-center rounded-control border-2 font-num text-28 font-bold leading-none text-paper-lit shadow-key short:h-10 short:text-24'

/**
 * The count: the hand's name and level, its points in fired clay × its mult in
 * turquoise glaze. While cards are lifted it reads what they would make; while a
 * play is counted it climbs beat by beat, then shows what it came to.
 */
export function CountPlate({ run }: { run: RunView }) {
  const shown = useShown()
  const picked = usePicked()
  const count = shown.count ?? previewOf(run, cardsOf(picked, shown.cards))
  const score = shown.count?.score ?? null
  return (
    <section aria-label="الحساب" className="relative rounded-card border-2 border-gold-deep/70 wood-face px-3 pt-1.5 pb-2 shadow-slab">
      <p className="flex h-6 items-baseline justify-center gap-2 text-center">
        {count ? (
          <>
            <span className="font-decree text-18 text-gold-lit">{HANDS[count.hand].name}</span>
            <span className="text-12 font-semibold text-ink-faint">{`مستوى ${String(count.level)}`}</span>
          </>
        ) : (
          <span className="text-13 font-medium text-ink-faint">اختار لحد 5 أوراق من يدك</span>
        )}
      </p>
      <div dir="ltr" className="mt-1 flex items-center gap-2">
        <span className={cn(BOX, 'clay-face border-clay-deep')}>{count ? num(count.points) : '0'}</span>
        <span className="font-decree text-28 text-gold-lit">×</span>
        <span className={cn(BOX, 'turquoise-face border-turquoise-deep')}>{count ? mult(count.mult) : '0'}</span>
      </div>
      {score !== null && (
        <p dir="ltr" className="absolute inset-x-0 -bottom-5 z-10 flex justify-center">
          <span className="animate-celebrate rounded-full border-2 border-gold-deep gold-face px-4 py-0.5 font-num text-22 font-bold leading-tight text-gold-ink shadow-key">{`= ${num(score)}`}</span>
        </p>
      )}
    </section>
  )
}
