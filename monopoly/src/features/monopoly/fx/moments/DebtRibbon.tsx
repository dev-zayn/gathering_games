import { WORDS } from '../data/words'
import { place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'

interface Props {
  amount: number
  whose: string
  ms: number
}

/** «مديون!»: a red ribbon whips across the screen with what is owed, and whips on. */
export function DebtRibbon({ amount, whose, ms }: Props) {
  const { w, h } = screenSize()
  const y = h * 0.34
  const span = w * 1.3
  return (
    <Act
      kf={[
        { offset: 0, opacity: 1, transform: place(w / 2 + span, y, -4, 1) },
        { offset: 0.18, opacity: 1, transform: place(w / 2 - 14, y, -4, 1) },
        { offset: 0.25, opacity: 1, transform: place(w / 2 + 5, y, -4, 1) },
        { offset: 0.3, opacity: 1, transform: place(w / 2, y, -4, 1) },
        { offset: 0.8, opacity: 1, transform: place(w / 2 - 6, y, -4, 1) },
        { offset: 1, opacity: 1, transform: place(w / 2 - span, y, -4, 1) },
      ]}
      ms={ms}
      rest={3}
      className="absolute start-0 top-0"
    >
      <div dir="rtl" className="crimson-face flex items-center justify-center gap-4 border-y-4 border-crimson-deep py-1.5 shadow-court" style={{ width: w * 1.24 }}>
        <span className="font-decree text-48 leading-none text-paper-lit text-outline">{WORDS.debt}</span>
        <span className="flex flex-col items-center">
          <span className="font-decree text-14 leading-tight text-paper-lit">{whose}</span>
          <bdi className="font-decree text-32 leading-none text-gold-lit text-outline">{amount}</bdi>
        </span>
      </div>
    </Act>
  )
}
