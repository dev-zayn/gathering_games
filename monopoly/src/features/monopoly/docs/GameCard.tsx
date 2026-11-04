import { Coin } from '@/features/monopoly/art/props'
import { CardArt } from '@/features/monopoly/art/cardart'
import { DECK_NAMES, type Card, type DeckId } from '@shared/data/cards'
import { cn } from '@/lib/utils'
import { cardAmount } from './card-amount'
import { Rosette } from './Rosette'

interface Props {
  deck: DeckId
  card: Card
  /** Runs the picture's loop. */
  live?: boolean
  /** Sets the card's width: it is 5:7 and everything on it scales with that width. */
  className?: string
}

/** The face of a «بختك» or «الجمعية» card, cream dinar paper, crisp from 110 px wide to 300 px and over. */
export function GameCard({ deck, card, live, className }: Props) {
  const amount = cardAmount(card.effect)
  return (
    <article dir="rtl" className={cn('doc-sheet aspect-[5/7]', live && 'live', className)}>
      <div className="gc-face paper-face shadow-court">
        <div className="gc-frame border-gold-deep" />
        {(['gc-tl', 'gc-tr', 'gc-bl', 'gc-br'] as const).map((corner) => (
          <Rosette key={corner} className={cn('gc-rosette', corner)} />
        ))}
        <header className={cn('gc-band', deck === 'chance' ? 'bg-terracotta' : 'bg-turquoise')}>
          <span className="gc-deck font-decree text-outline text-paper-lit">{DECK_NAMES[deck]}</span>
        </header>
        <CardArt id={card.art} className="gc-art" />
        <h3 className="gc-title font-deed font-bold text-paper-ink">{card.title}</h3>
        <p className="gc-text font-sans text-paper-soft">{card.text}</p>
        <footer
          className={cn(
            'gc-amount font-decree',
            amount.tone === 'gain' && 'text-g-tigris',
            amount.tone === 'pay' && 'text-crimson',
            amount.tone === 'move' && 'text-paper-ink',
          )}
        >
          {amount.coin && <Coin className="gc-coin" />}
          {amount.figure && <bdi dir="ltr" className="gc-figure">{amount.figure}</bdi>}
          <span className="gc-words">{amount.words}</span>
        </footer>
      </div>
    </article>
  )
}
