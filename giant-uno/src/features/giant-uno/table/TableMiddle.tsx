import { COLOR_NAMES } from '@shared/data/deck'
import type { UnoView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import type { Origin } from '../fx/use-play-origin'
import { GLOW, SUIT_BG } from '../lib/cards'
import { DirectionRing } from './DirectionRing'
import { DiscardPile } from './DiscardPile'
import { DrawDeck } from './DrawDeck'
import { PileStamp } from './PileStamp'

interface Props {
  view: UnoView
  origin: Origin | null
  /** The deck takes a tap: your move and you have not drawn yet. */
  canDraw: boolean
  onDraw: () => void
}

/**
 * The middle of the table, glowing in the colour to follow: the deck, the
 * pile, the ring turning the way play goes, and what the last card did.
 */
export function TableMiddle({ view, origin, canDraw, onDraw }: Props) {
  const top = view.top
  return (
    <section aria-label="الطاولة" className="relative grid h-64 place-items-center short:h-48">
      <div aria-hidden className={cn('absolute size-72 rounded-full bg-radial to-transparent to-65% transition-colors duration-500 short:size-60', GLOW[view.color])} />
      <DirectionRing dir={view.dir} />
      <div className="relative flex items-center gap-8" dir="ltr">
        <DrawDeck count={view.pile} canDraw={canDraw} onDraw={onDraw} />
        <div className="relative">
          <DiscardPile top={top} origin={origin} />
          {top && origin?.card === top.id && <PileStamp key={top.id} card={top} color={view.color} house={view.options.house} />}
        </div>
      </div>
      <span className="absolute bottom-0 flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-3 pt-0.5 font-display text-15 leading-snug text-ink shadow-hard">
        <span aria-hidden className={cn('size-3.5 rounded-full border-2 border-ink', SUIT_BG[view.color])} />
        {`اللون: ${COLOR_NAMES[view.color]}`}
      </span>
    </section>
  )
}
