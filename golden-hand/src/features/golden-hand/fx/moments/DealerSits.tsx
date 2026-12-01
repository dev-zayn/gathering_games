import type { DealerId, Suit } from '@shared/run/types'
import { DEALERS, dealerText } from '@shared/run'
import { DealerArt } from '../../art/dealers'

/** The floor's dealer takes the table before its game: the portrait, the name, the house rule. */
export function DealerSits({ id, suit }: { id: DealerId; suit: Suit | null }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6">
      <div className="absolute inset-0 animate-in fade-in duration-200 bg-palace/90" />
      <div className="relative animate-crown">
        <DealerArt id={id} className="size-40 drop-shadow-[0_12px_24px_rgb(0_0_0/0.6)]" />
      </div>
      <p className="relative animate-celebrate font-decree text-40 leading-tight text-gold-lit [-webkit-text-stroke:0.08em_#0b0b0d] [paint-order:stroke_fill]">
        {DEALERS[id].name}
      </p>
      <p className="relative animate-rise-in rounded-full border border-crimson/60 bg-crimson-soft/80 px-4 py-1 text-center text-16 font-semibold text-crimson-lit [animation-delay:250ms]">
        {dealerText(id, suit)}
      </p>
    </div>
  )
}
