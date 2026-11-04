import { WORDS } from '../data/words'
import { place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'

/** «دورك!»: a gold slip slides in, quivers, slides on. */
export function YourTurnBanner({ ms }: { ms: number }) {
  const { w, h } = screenSize()
  const y = h * 0.26
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(w + 120, y, -5, 1) },
        { offset: 0.2, opacity: 1, transform: place(w / 2 - 12, y, -3, 1.05) },
        { offset: 0.3, opacity: 1, transform: place(w / 2 + 4, y, -3, 1) },
        { offset: 0.36, opacity: 1, transform: place(w / 2, y, -3, 1) },
        { offset: 0.76, opacity: 1, transform: place(w / 2 - 6, y, -3, 1) },
        { offset: 1, opacity: 0, transform: place(-120, y, -5, 1) },
      ]}
      ms={ms}
      rest={3}
      className="absolute start-0 top-0"
    >
      <div dir="rtl" className="gold-face rounded-control border-2 border-paper-ink px-7 pt-1.5 pb-2.5 shadow-court">
        <span className="whitespace-nowrap font-decree text-48 leading-none text-gold-ink">{WORDS.yourTurn}</span>
      </div>
    </Act>
  )
}
