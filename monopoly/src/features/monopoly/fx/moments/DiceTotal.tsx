import type { Dice } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { place } from '../lib/css'
import { Act } from './Act'

interface Props {
  dice: Dice
  x: number
  y: number
  /** Its whole life, ms: it pops up when the dice stop (`showAt`) and goes with them. */
  ms: number
  showAt: number
  /** A gold plate for doubles. */
  doubles?: boolean
}

/**
 * Under the thrown dice once they stop: each die's number in the dice's own order, and the sum
 * big, so nobody counts pips on a small tilted cube.
 */
export function DiceTotal({ dice, x, y, ms, showAt, doubles = false }: Props) {
  const s = Math.min(0.7, showAt / ms)
  const [a, b] = dice
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(x, y + 8, 0, 0.6) },
        { offset: s, opacity: 0, transform: place(x, y + 8, 0, 0.6) },
        { offset: s + 0.06, opacity: 1, transform: place(x, y, 0, 1.14) },
        { offset: s + 0.11, opacity: 1, transform: place(x, y, 0, 1) },
        { offset: 0.9, opacity: 1, transform: place(x, y, 0, 1) },
        { offset: 1, opacity: 0, transform: place(x, y, 0, 0.9) },
      ]}
      ms={ms}
      rest={3}
      className="absolute start-0 top-0"
    >
      <div
        dir="ltr"
        className={cn(
          'flex items-center gap-1.5 rounded-card border-3 border-paper-ink px-3.5 py-1 font-decree leading-none shadow-court',
          doubles ? 'gold-face text-gold-ink' : 'bg-velvet-deep text-paper-lit',
        )}
      >
        <span className="text-24">{a}</span>
        <span className="text-18 opacity-70">+</span>
        <span className="text-24">{b}</span>
        <span className="text-18 opacity-70">=</span>
        {/* No sticker outline: at this size it fills the small holes of Lalezar's 6, 8 and 9. */}
        <span className={cn('text-40', doubles ? 'text-crimson-deep' : 'text-gold-lit')}>{a + b}</span>
      </div>
    </Act>
  )
}
