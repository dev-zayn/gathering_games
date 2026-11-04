import { Banknote, Coin, Keychain, Moneybag } from '@/features/monopoly/art/props'
import { DeedCard } from '@/features/monopoly/docs/DeedCard'
import { WORDS } from '../data/words'
import type { FlightArt as Art } from '../lib/flight-plan'

interface Props {
  art: Art
  amount?: number
  tile?: number
}

/** What is in the air: a coin, a note, a heavy bag, a tax paper, a key, a deed. */
export function FlightArt({ art, amount, tile }: Props) {
  switch (art) {
    case 'coin':
      return <Coin spin className="live size-8" />
    case 'note':
      return <Banknote amount={amount} className="w-20" />
    case 'bag':
      return <Moneybag className="size-20" />
    case 'key':
      return <Keychain className="size-12" />
    case 'deed':
      return (
        <div className="w-28">
          <DeedCard tile={tile ?? 1} className="w-full" />
        </div>
      )
    case 'paper':
      return <div className="paper-face h-10 w-14 rounded-control border border-paper-soft/40 shadow-court" />
    case 'tax':
      return (
        <div dir="rtl" className="paper-face rounded-control border-2 border-crimson-deep px-3 py-1 shadow-court">
          <span className="font-deed text-20 font-bold text-crimson">{WORDS.tax}</span>
        </div>
      )
  }
}
