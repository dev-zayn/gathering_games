import { useEffect } from 'react'
import type { SpotView } from '@shared/protocol'
import { SymbolBadge } from '@/components/game/SymbolBadge'
import { haptic } from '@/lib/miniapp'
import { cn } from '@/lib/utils'

/** The latest catch, in a line over the cards: who caught what, and who it landed on. */
export function CatchLine({ view }: { view: SpotView }) {
  const last = view.last
  const n = last?.n ?? 0
  const hitYou = !!last?.toYou

  useEffect(() => {
    // A buzz when it lands on you; your own catch already buzzed on the tap.
    if (n > 0 && hitYou) haptic('long')
  }, [n, hitYou])

  if (!last) {
    return <p className="flex min-h-11 items-center justify-center text-center font-display text-15 font-bold text-ink-faint">لگط الرمز المشترك!</p>
  }
  const [before, after] = last.you
    ? [last.to ? 'لگطتها' : 'لگطتها!', last.to ? `وراحت لـ${last.to}` : '']
    : last.toYou
      ? [`${last.by} لگط`, 'وانطاك الورق']
      : [`${last.by} لگط`, last.to ? `وانطاها لـ${last.to}` : '']

  return (
    <p
      key={n}
      role="status"
      aria-live="polite"
      className={cn(
        'flex min-h-11 animate-pixel-pop items-center justify-center gap-2 text-center font-display text-17 font-extrabold',
        last.you ? 'text-success' : last.toYou ? 'text-plasma' : 'text-ink',
      )}
    >
      <span className="truncate">{before}</span>
      <SymbolBadge symbol={last.symbol} />
      {after && <span className="truncate">{after}</span>}
    </p>
  )
}
