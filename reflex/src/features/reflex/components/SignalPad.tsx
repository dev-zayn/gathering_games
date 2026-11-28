import { PixelTag } from '@/components/game/PixelTag'
import { cn } from '@/lib/utils'

interface Props {
  /** The 8-bit line over the pad: «DRAW 3», «LIGHT 2/5». */
  head: string
  /** The pad's big word: «استنى…», «دوس!», a time. */
  line: string
  tag: string
  sub: string
  /** The pad's flood at this moment (`bg-coin text-screen` on the signal). */
  tint: string
  /** The signal is up: night type on the coin, and no entrance on the line. */
  go: boolean
  /** Changes with each moment, to play the line's pop-in again. */
  beat: string
  disabled?: boolean
  onTap: (timeStamp: number) => void
}

/**
 * A pad that is a signal and a key at once, the whole of it: the room's
 * draw and the run alone. It fires on pointer-DOWN and hands over the
 * event's own timestamp: waiting for the release, or for the handler, would
 * add lag that is not the player's.
 */
export function SignalPad({ head, line, tag, sub, tint, go, beat, disabled, onTap }: Props) {
  return (
    <button
      data-own-feedback
      type="button"
      aria-label={`${line} ${sub}`}
      disabled={disabled}
      onPointerDown={(e) => {
        e.preventDefault()
        onTap(e.timeStamp)
      }}
      className={cn(
        'relative flex min-h-80 flex-1 touch-none flex-col items-center justify-center gap-3 overflow-hidden rounded-section bg-screen text-neon glow-box select-none disabled:cursor-default',
        tint,
      )}
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 scanlines" />
      <PixelTag className={cn('relative', go ? 'text-screen' : 'text-coin')}>{head}</PixelTag>
      <span
        key={beat}
        // The signal shows at once: a pop-in would hold it back from the eye.
        className={cn('relative font-display text-56 font-extrabold', go ? 'text-screen' : 'animate-pixel-pop text-ink glow-text')}
      >
        {line}
      </span>
      <PixelTag className={cn('relative text-12', go ? 'text-screen' : 'text-neon')}>{tag}</PixelTag>
      {sub && <span className="relative font-display text-15 font-bold text-ink-soft">{sub}</span>}
    </button>
  )
}
