import type { SpotCard } from '@shared/protocol'
import { drawSymbol, symbolName } from '@/art/symbols'
import { Tray, type TrayTone } from '@/art/Tray'
import { TrayCloth } from '@/art/TrayCloth'
import { cn } from '@/lib/utils'
import { layoutOf } from '../lib/layout'

interface Props {
  card: SpotCard | null
  seed: number
  /** False until the host's clock reaches the card's `at`: every phone turns it up at once. */
  faceUp: boolean
  /** Whose tray: the cloth under it says so. */
  tone?: TrayTone
  /** A tap on one of its things. Absent: the tray is only looked at. */
  onSpot?: (symbol: number) => void
  /** Bumps on a wrong tap on this tray: it shakes once. */
  shake?: number
  /** Said in the empty place when there is no tray. */
  empty?: string
  /** A small tray (the triplet's grid, another player's): bigger things in the same places. */
  dense?: boolean
  label: string
  className?: string
}

/** How much of the tray's width a thing takes, for the layout's size. */
const SCALE = 1.28

/**
 * One card: a brass tray seen from above with eight of the market's things on
 * it, one in the middle and seven round it, each its own size and turn. Under a
 * cloth until it is turned up. The things are keys that fire on touch-down, not
 * on release: a race is won in the first few milliseconds.
 */
export function SpotDisc({ card, seed, faceUp, tone = 'pile', onSpot, shake = 0, empty, dense = false, label, className }: Props) {
  if (!card) {
    return (
      <div
        role="group"
        aria-label={label}
        className={cn('relative grid aspect-square w-full place-items-center rounded-full border-[2.5px] border-dashed border-jute-dark/70 p-5', className)}
      >
        {empty && <span className="text-center font-sign text-17 leading-tight text-ink-soft">{empty}</span>}
      </div>
    )
  }
  return (
    <div
      key={shake}
      role="group"
      aria-label={label}
      dir="ltr"
      className={cn('@container relative aspect-square w-full', shake > 0 && 'animate-shake', className)}
    >
      {!faceUp ? (
        <TrayCloth className="absolute inset-0 size-full" />
      ) : (
        <>
          <Tray tone={tone} className="absolute inset-0 size-full" />
          {layoutOf(card, seed).map((p) => {
            const side = p.size * SCALE * (dense ? 1.15 : 1)
            const place = {
              left: `${String(p.x - p.hit / 2)}%`,
              top: `${String(p.y - p.hit / 2)}%`,
              width: `${String(p.hit)}%`,
              height: `${String(p.hit)}%`,
            }
            const picture = drawSymbol(p.symbol, {
              style: { width: `${String(side)}cqw`, height: `${String(side)}cqw`, transform: `rotate(${String(p.turn)}deg)` },
            }) ?? (
              <span aria-hidden className="font-sign text-ink" style={{ fontSize: `${String(side / 2)}cqw` }}>
                {symbolName(p.symbol)}
              </span>
            )
            // A tray only looked at holds pictures, not keys (it may sit inside a key itself).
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
                className="absolute grid touch-manipulation place-items-center rounded-full outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/60 active:bg-cream/40"
                style={place}
              >
                {picture}
              </button>
            )
          })}
        </>
      )}
    </div>
  )
}
