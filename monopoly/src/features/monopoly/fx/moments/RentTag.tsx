import { WORDS, timesWord } from '../data/words'
import { lifeOfWord } from '../lib/frames'
import { Act } from './Act'

interface Props {
  amount: number
  times?: number
  x: number
  y: number
  color: string
  ms: number
  delay?: number
}

/** «إيجار 200» on a little board in the owner's colour, rising over the tile. */
export function RentTag({ amount, times, x, y, color, ms, delay }: Props) {
  return (
    <Act kf={lifeOfWord(x, y, 52, -2, 0.2, 0.2)} ms={ms} delay={delay} className="absolute start-0 top-0">
      <div dir="rtl" className="flex items-baseline gap-1.5 rounded-control border-2 border-paper-ink px-3 pt-0.5 pb-1 shadow-court" style={{ background: color }}>
        <span className="whitespace-nowrap font-decree text-22 leading-none text-paper-lit text-outline">{WORDS.rent}</span>
        <bdi className="font-decree text-32 leading-none text-gold-lit text-outline">{amount}</bdi>
        {times !== undefined && times > 1 && <bdi className="font-decree text-16 text-paper-lit text-outline">{timesWord(times)}</bdi>}
      </div>
    </Act>
  )
}
