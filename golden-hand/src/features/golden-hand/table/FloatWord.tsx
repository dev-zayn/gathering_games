import { cn } from '@/lib/utils'
import type { Pulse, Tone } from '../fx/pulse-store'

const TONES: Record<Tone, string> = {
  points: 'text-clay-lit',
  mult: 'text-turquoise-lit',
  times: 'text-gold-lit text-28',
  money: 'text-silver',
  silenced: 'text-ink-faint text-14',
  grow: 'text-jade',
}

/** What a card or a charm just added, rising off it. Keyed by the pulse's number, so a second word plays again. */
export function FloatWord({ pulse, className }: { pulse: Pulse; className?: string }) {
  return (
    <span
      aria-hidden
      dir="ltr"
      className={cn(
        'pointer-events-none absolute inset-x-0 -top-7 z-30 animate-float-up text-center font-num text-22 font-bold leading-none whitespace-nowrap [-webkit-text-stroke:0.14em_#0b0b0d] [paint-order:stroke_fill]',
        TONES[pulse.tone],
        className,
      )}
    >
      {pulse.text}
    </span>
  )
}
