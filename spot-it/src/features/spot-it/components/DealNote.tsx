import type { SpotView } from '@shared/protocol'
import { PixelTag } from '@/components/game/PixelTag'
import { cn } from '@/lib/utils'

/** Over the hot potato's countdown: who lost the last deal, and which deal this is. */
export function DealNote({ view }: { view: SpotView }) {
  const loser = view.mode === 'potato' && view.deal > 1 ? view.dealLoser : null
  return (
    <>
      {loser && (
        <p className={cn('animate-rise-in font-display text-18 font-extrabold', loser.you ? 'text-plasma' : 'text-ink')}>
          {loser.you ? `بقت بإيدك! خسرت ${String(loser.cards)} ورقات 🔥` : `${loser.name} بقى شايلها 🔥`}
        </p>
      )}
      {view.deals > 0 && <PixelTag className="text-neon">{`DEAL ${String(view.deal)}/${String(view.deals)}`}</PixelTag>}
    </>
  )
}
