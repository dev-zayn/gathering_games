import { CrownMark } from '@/features/monopoly/art/props'
import type { TokenId } from '@shared/data/tokens'
import { WORDS } from '../data/words'
import { place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { TokenSticker } from './TokenSticker'
import { Veil } from './Veil'

interface Props {
  seats: readonly { token: TokenId | null; name: string }[]
  /** One token's entrance, ms. */
  stepMs: number
  ms: number
}

/** The order of play: tokens march on in a row, right to left the way the page reads, and the first gets the crown. */
export function OrderParade({ seats, stepMs, ms }: Props) {
  const { w, h } = screenSize()
  const y = h * 0.42
  const gap = Math.min(84, (w - 24) / Math.max(1, seats.length))
  const xOf = (i: number) => w / 2 + ((seats.length - 1) / 2 - i) * gap
  const crownAt = (seats.length * stepMs + 120) / ms
  return (
    <>
      <Veil ms={ms} peak={0.78} />
      {seats.map((s, i) => {
        const x = xOf(i)
        const start = (i * stepMs) / ms
        const span = 420 / ms
        return (
          <Act
            key={`s${String(i)}`}
            kf={[
              { offset: 0, opacity: 0, transform: place(w + 60, y - 34, 0, 0.8) },
              { offset: start, opacity: 0, transform: place(w + 60, y - 34, 0, 0.8) },
              { offset: Math.min(0.9, start + span * 0.6), opacity: 1, transform: place(x, y - 28, 8, 1) },
              { offset: Math.min(0.91, start + span * 0.8), opacity: 1, transform: place(x, y + 3, -5, 1.08) },
              { offset: Math.min(0.92, start + span), opacity: 1, transform: place(x, y, 0, 1) },
              { offset: 0.94, opacity: 1, transform: place(x, y, 0, 1) },
              { offset: 1, opacity: 0, transform: place(x, y - 8, 0, 1) },
            ]}
            ms={ms}
            rest={4}
            className="absolute start-0 top-0"
          >
            <div dir="rtl" className="flex flex-col items-center" style={{ width: gap }}>
              <TokenSticker token={s.token} className="w-full" />
              <span className="w-full truncate text-center font-decree text-14 leading-tight text-paper-lit">{s.name}</span>
              <span className="font-decree text-20 leading-none text-gold-lit text-outline">{i + 1}</span>
            </div>
          </Act>
        )
      })}
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(xOf(0), -70, -18, 1.4) },
          { offset: Math.min(0.8, crownAt - 0.1), opacity: 0, transform: place(xOf(0), -70, -18, 1.4) },
          { offset: Math.min(0.86, crownAt), opacity: 1, transform: place(xOf(0), y - gap * 0.82, 6, 1) },
          { offset: Math.min(0.9, crownAt + 0.05), opacity: 1, transform: place(xOf(0), y - gap * 0.7, -3, 1.08) },
          { offset: 0.94, opacity: 1, transform: place(xOf(0), y - gap * 0.76, 0, 1) },
          { offset: 1, opacity: 0, transform: place(xOf(0), y - gap * 0.84, 0, 1) },
        ]}
        ms={ms}
        rest={4}
        className="absolute start-0 top-0"
      >
        <CrownMark style={{ width: gap * 0.8, height: gap * 0.8 }} />
      </Act>
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(xOf(0), y + 92, 0, 1) },
          { offset: Math.min(0.86, crownAt), opacity: 0, transform: place(xOf(0), y + 92, 0, 1) },
          { offset: Math.min(0.92, crownAt + 0.06), opacity: 1, transform: place(xOf(0), y + 92, 0, 1) },
          { offset: 0.96, opacity: 1, transform: place(xOf(0), y + 92, 0, 1) },
          { offset: 1, opacity: 0, transform: place(xOf(0), y + 92, 0, 1) },
        ]}
        ms={ms}
        rest={3}
        className="absolute start-0 top-0"
      >
        <span dir="rtl" className="block whitespace-nowrap font-decree text-22 leading-none text-gold-lit text-outline">
          {WORDS.firstUp}
        </span>
      </Act>
    </>
  )
}
