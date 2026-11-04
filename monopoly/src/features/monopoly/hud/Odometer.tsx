import { cn } from '@/lib/utils'

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const

/** One wheel of the counter: all ten digits in a strip, turned to `digit`. */
function Wheel({ digit }: { digit: number }) {
  return (
    <span className="h-lh overflow-hidden">
      <span className="flex flex-col transition-transform duration-500 ease-settle" style={{ transform: `translateY(${String(-digit * 10)}%)` }}>
        {DIGITS.map((d) => (
          <span key={d} className="h-lh text-center">
            {d}
          </span>
        ))}
      </span>
    </span>
  )
}

/** A real rolling counter: every digit a wheel that turns to its place. */
export function Odometer({ value, className }: { value: number; className?: string }) {
  const text = String(Math.max(0, Math.round(value)))
  // Keyed from the right, so a wheel keeps its place when a digit is added.
  const wheels = text.split('').map((c, i) => ({ place: text.length - i, digit: Number(c) }))
  return (
    <span dir="ltr" role="img" aria-label={text} className={cn('inline-flex font-decree leading-tight', className)}>
      {wheels.map((w) => (
        <Wheel key={w.place} digit={w.digit} />
      ))}
      {value < 0 && <span>-</span>}
    </span>
  )
}
