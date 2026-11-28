import { cardName } from '@shared/data/deck'
import type { UnoCard } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { SUIT_FILL } from '../lib/cards'
import { CardCorner } from './CardCorner'
import { CardMiddle } from './CardMiddle'

interface Props {
  card: UnoCard
  className?: string
  /** Read out by a screen reader; off when the card sits inside a key that says it. */
  label?: boolean
}

/**
 * One card face up: white card stock, its colour (the wilds' black), a white
 * disc with the number or the mark in the middle, and the same small in two
 * corners. Width from `className`; the height follows at 2:3.
 */
export function CardFace({ card, className, label = true }: Props) {
  const face = card.color ? SUIT_FILL[card.color] : 'fill-suit-wild'
  return (
    <svg
      viewBox="0 0 100 150"
      // Numbers and «+4» read left to right inside the Arabic page (SVG text takes `direction`, not `dir`).
      direction="ltr"
      role={label ? 'img' : undefined}
      aria-label={label ? cardName(card) : undefined}
      aria-hidden={label ? undefined : true}
      className={cn('block aspect-2/3 shrink-0 select-none', className)}
    >
      <rect width="100" height="150" rx="11" className="fill-paper" />
      <rect x="5" y="5" width="90" height="140" rx="7" className={face} />
      <CardMiddle card={card} />
      <CardCorner card={card} transform="translate(17 22)" />
      <CardCorner card={card} transform="translate(83 128) rotate(180)" />
    </svg>
  )
}
