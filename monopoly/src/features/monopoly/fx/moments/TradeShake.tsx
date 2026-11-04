import type { TokenId } from '@shared/data/tokens'
import { Handshake } from '../art/Handshake'
import { WORDS } from '../data/words'
import type { Flight } from '../lib/flight-plan'
import { place } from '../lib/css'
import { Act } from './Act'
import { Flights } from './Flights'
import { PoofAt } from './PoofAt'
import { TokenSticker } from './TokenSticker'
import { Veil } from './Veil'

interface Seat {
  token: TokenId | null
  name: string
}

interface Props {
  a: Seat
  b: Seat
  flights: readonly Flight[]
  /** Hands meet, ms. */
  shake: number
  ms: number
  x: { a: number; b: number; mid: number }
  y: number
}

/** A deal: two avatars, papers and notes crossing between them, then they come together and shake. */
export function TradeShake({ a, b, flights, shake, ms, x, y }: Props) {
  const s = shake / ms
  const seat = (home: number, near: number, side: number, who: Seat) => (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(home + side * 30, y, 0, 0.6) },
        { offset: 0.12, opacity: 1, transform: place(home, y, 0, 1) },
        { offset: s - 0.08, opacity: 1, transform: place(home - side * 6, y, side * 3, 1) },
        { offset: s, opacity: 1, transform: place(near, y - 6, -side * 6, 1.12) },
        { offset: s + 0.05, opacity: 1, transform: place(near, y, 0, 1) },
        { offset: 0.92, opacity: 1, transform: place(near, y, 0, 1) },
        { offset: 1, opacity: 0, transform: place(near, y + 8, 0, 0.94) },
      ]}
      ms={ms}
      rest={1}
      className="absolute start-0 top-0"
    >
      <div dir="rtl" className="flex flex-col items-center">
        <TokenSticker token={who.token} className="size-20" />
        <span className="max-w-24 truncate font-decree text-16 leading-tight text-paper-lit text-outline">{who.name}</span>
      </div>
    </Act>
  )
  return (
    <>
      <Veil ms={ms} peak={0.8} />
      {seat(x.a, x.mid - 58, -1, a)}
      {seat(x.b, x.mid + 58, 1, b)}
      <Flights items={flights} />
      <PoofAt x={x.mid} y={y} ms={520} delay={shake} kind="spark" size="size-40" />
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(x.mid, y + 2, 0, 0.3) },
          { offset: s - 0.001, opacity: 0, transform: place(x.mid, y + 2, 0, 0.3) },
          { offset: s + 0.05, opacity: 1, transform: place(x.mid, y + 2, -6, 1.12) },
          { offset: s + 0.1, opacity: 1, transform: place(x.mid, y + 8, 5, 1) },
          { offset: s + 0.15, opacity: 1, transform: place(x.mid, y - 4, -5, 1) },
          { offset: s + 0.2, opacity: 1, transform: place(x.mid, y + 4, 3, 1) },
          { offset: 0.92, opacity: 1, transform: place(x.mid, y + 2, 0, 1) },
          { offset: 1, opacity: 0, transform: place(x.mid, y + 2, 0, 0.96) },
        ]}
        ms={ms}
        rest={3}
        className="absolute start-0 top-0 w-32"
      >
        <Handshake className="w-full" />
      </Act>
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(x.mid, y + 96, -3, 0.5) },
          { offset: s, opacity: 0, transform: place(x.mid, y + 96, -3, 0.5) },
          { offset: s + 0.06, opacity: 1, transform: place(x.mid, y + 96, -3, 1.14) },
          { offset: s + 0.11, opacity: 1, transform: place(x.mid, y + 96, -3, 1) },
          { offset: 0.92, opacity: 1, transform: place(x.mid, y + 96, -3, 1) },
          { offset: 1, opacity: 0, transform: place(x.mid, y + 96, -3, 1) },
        ]}
        ms={ms}
        rest={3}
        className="absolute start-0 top-0"
      >
        <span dir="rtl" className="block whitespace-nowrap font-decree text-40 leading-none text-gold-lit text-outline">
          {WORDS.dealDone}
        </span>
      </Act>
    </>
  )
}
