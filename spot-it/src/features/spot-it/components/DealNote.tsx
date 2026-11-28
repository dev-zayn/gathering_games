import type { SpotView } from '@shared/protocol'
import { Tag } from '@/components/souq/Tag'
import { cn } from '@/lib/utils'

/** Over the hot potato's countdown: who lost the last deal, and which deal this is. */
export function DealNote({ view }: { view: SpotView }) {
  const loser = view.mode === 'potato' && view.deal > 1 ? view.dealLoser : null
  return (
    <>
      {loser && (
        <p className={cn('animate-rise-in rounded-control bg-cream/90 px-3 pt-1 font-sign text-22', loser.you ? 'text-sumac' : 'text-ink')}>
          {loser.you ? `بقت بإيدك! خسرت ${String(loser.cards)} صواني` : `${loser.name} بقى شايلها`}
        </p>
      )}
      {view.deals > 0 && <Tag tone="turmeric">{`الدور ${String(view.deal)} من ${String(view.deals)}`}</Tag>}
    </>
  )
}
