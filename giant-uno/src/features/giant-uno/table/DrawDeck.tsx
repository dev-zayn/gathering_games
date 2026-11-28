import { cn } from '@/lib/utils'
import { CardBack } from '../cards/CardBack'
import { anchor } from '../fx/anchors'

interface Props {
  count: number
  /** Your move and you have not drawn yet: it takes a tap. */
  canDraw: boolean
  onDraw: () => void
}

/** The draw pile: a stack face down, its count, and on your move a gold «اسحب» bobbing on it. */
export function DrawDeck({ count, canDraw, onDraw }: Props) {
  return (
    <button
      ref={anchor('deck')}
      type="button"
      aria-label={canDraw ? `اسحب ورقة (بالكومة ${String(count)})` : `بالكومة ${String(count)} ورقة`}
      disabled={!canDraw}
      onClick={onDraw}
      className={cn(
        'relative w-20 shrink-0 rounded-card outline-none focus-visible:ring-3 focus-visible:ring-gold disabled:cursor-default short:w-17',
        canDraw && 'animate-breathe',
      )}
    >
      <CardBack className="absolute top-1.5 left-1.5 w-full opacity-80" />
      <CardBack className="absolute top-0.75 left-0.75 w-full" />
      <CardBack className="relative w-full shadow-card" />
      <span className="absolute inset-x-0 -bottom-3 mx-auto w-fit rounded-full border-2 border-ink bg-cream px-2 pt-0.5 font-display text-15 leading-tight text-ink">
        {String(count)}
      </span>
      {canDraw && (
        <span className="absolute inset-x-0 -top-4 mx-auto w-fit animate-bob rounded-full border-2 border-ink bg-gold px-2.5 pt-0.5 font-display text-16 leading-tight text-ink shadow-hard">
          اسحب
        </span>
      )}
    </button>
  )
}
