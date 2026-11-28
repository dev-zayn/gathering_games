import { HOUSE_RULES } from '@shared/data/deck'
import type { UnoCard, UnoColor, UnoHouseRule } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { FLARE } from '../lib/cards'

interface Props {
  card: UnoCard
  /** The colour to follow now: a wild's call flares in it. */
  color: UnoColor
  house: UnoHouseRule
}

const WORDS: Partial<Record<UnoCard['kind'], string>> = {
  skip: 'طار الدور!',
  reverse: 'انعكس!',
  draw2: '+2',
  wild4: '+4',
}

/** What a card does, stamped over the pile as it lands; a wild's colour flaring out of it. */
export function PileStamp({ card, color, house }: Props) {
  const wild = card.color === null
  const words = card.kind === 'custom' ? HOUSE_RULES[house].title : WORDS[card.kind]
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      {wild && <span className={cn('col-start-1 row-start-1 size-44 animate-flare rounded-full border-12', FLARE[color])} />}
      {words && (
        <span dir="ltr" className="col-start-1 row-start-1 animate-stamp font-display text-48 leading-none whitespace-nowrap text-gold ink-outline">
          {words}
        </span>
      )}
    </div>
  )
}
