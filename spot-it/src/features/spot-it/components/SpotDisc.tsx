import type { SpotCard } from '@shared/protocol'
import { PixelSprite } from '@/components/PixelSprite'
import { symbolGlyph, symbolName } from '@/lib/symbols'
import { cn } from '@/lib/utils'
import { layoutOf } from '../lib/layout'

/** Whose card it is: its neon tube says so. */
export type DiscTone = 'pile' | 'mine' | 'rival' | 'grid'

const TONES: Record<DiscTone, string> = {
  pile: 'border-coin',
  mine: 'border-neon',
  rival: 'border-plasma',
  grid: 'border-coin',
}

interface Props {
  card: SpotCard | null
  seed: number
  /** False until the host's clock reaches the card's `at`: every phone turns it up at once. */
  faceUp: boolean
  tone?: DiscTone
  /** A tap on one of its symbols. Absent: the card is only looked at. */
  onSpot?: (symbol: number) => void
  /** Bumps on a wrong tap on this card: it shakes once. */
  shake?: number
  /** Said in the empty ring when there is no card. */
  empty?: string
  /** A small card (the triplet's grid, another player's): bigger symbols in the same places. */
  dense?: boolean
  label: string
  className?: string
}

/**
 * One round card in its neon tube: eight symbols, one in the middle and seven
 * round it, each its own size and turn; face down, the CRT with the eye. The
 * symbols are keys that fire on touch-down, not on release: a race is won in
 * the first few milliseconds. A card only looked at holds pictures, not keys
 * (it may sit inside a key itself).
 */
export function SpotDisc({ card, seed, faceUp, tone = 'pile', onSpot, shake = 0, empty, dense = false, label, className }: Props) {
  if (!card) {
    return (
      <div
        role="group"
        aria-label={label}
        className={cn('relative grid aspect-square w-full place-items-center rounded-full border-4 border-dashed border-dash p-5', className)}
      >
        {empty && <span className="text-center font-display text-14 font-bold text-ink-faint">{empty}</span>}
      </div>
    )
  }
  return (
    <div
      key={shake}
      role="group"
      aria-label={label}
      dir="ltr"
      className={cn(
        '@container relative aspect-square w-full rounded-full border-4 bg-card shadow-pixel',
        TONES[tone],
        shake > 0 && 'animate-shake',
        className,
      )}
    >
      {!faceUp ? (
        <span aria-hidden className="absolute inset-2 flex items-center justify-center rounded-full bg-screen pixel-grid">
          <PixelSprite name="eye" className="size-1/3 animate-blink" />
        </span>
      ) : (
        layoutOf(card, seed).map((p) => {
          const side = p.size * (dense ? 1.22 : 1.1)
          const place = {
            left: `${String(p.x - p.hit / 2)}%`,
            top: `${String(p.y - p.hit / 2)}%`,
            width: `${String(p.hit)}%`,
            height: `${String(p.hit)}%`,
          }
          const picture = (
            <span aria-hidden className="leading-none" style={{ fontSize: `${String(side)}cqw`, transform: `rotate(${String(p.turn)}deg)` }}>
              {symbolGlyph(p.symbol)}
            </span>
          )
          if (!onSpot) {
            return (
              <span key={p.symbol} role="img" aria-label={symbolName(p.symbol)} className="absolute grid place-items-center" style={place}>
                {picture}
              </span>
            )
          }
          return (
            <button
              data-own-feedback
              key={p.symbol}
              type="button"
              aria-label={symbolName(p.symbol)}
              onPointerDown={(e) => {
                if (e.button !== 0) return
                e.preventDefault()
                onSpot(p.symbol)
              }}
              onClick={(e) => {
                // Keyboards press without a pointer: `detail` 0.
                if (e.detail === 0) onSpot(p.symbol)
              }}
              className="absolute grid touch-manipulation place-items-center rounded-full outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-ghost"
              style={place}
            >
              {picture}
            </button>
          )
        })
      )}
    </div>
  )
}
