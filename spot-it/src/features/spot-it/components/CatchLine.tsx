import { useEffect } from 'react'
import type { SpotView } from '@shared/protocol'
import { SymbolCoin } from '@/components/souq/SymbolCoin'
import { haptic } from '@/lib/miniapp'
import { cn } from '@/lib/utils'

/** The latest catch, in a line over the trays: who caught what, and who it landed on. */
export function CatchLine({ view }: { view: SpotView }) {
  const last = view.last
  const n = last?.n ?? 0
  const hitYou = !!last?.toYou

  useEffect(() => {
    // A buzz when it lands on you; your own catch already buzzed on the tap.
    if (n > 0 && hitYou) haptic('long')
  }, [n, hitYou])

  if (!last) {
    return <p className="flex min-h-11 items-center justify-center text-center font-sign text-20 text-ink-soft">لگط الشي المشترك!</p>
  }
  const [before, after] = last.you
    ? [last.to ? 'لگطتها' : 'لگطتها!', last.to ? `وراحت لـ${last.to}` : '']
    : last.toYou
      ? [`${last.by} لگط`, 'وانطاك الصواني']
      : [`${last.by} لگط`, last.to ? `وانطاها لـ${last.to}` : '']

  return (
    <p
      key={n}
      role="status"
      aria-live="polite"
      className={cn(
        'flex min-h-11 animate-pop items-center justify-center gap-2 text-center font-sign text-22 leading-none',
        last.you ? 'text-pistachio-deep' : last.toYou ? 'text-sumac' : 'text-ink',
      )}
    >
      <span className="truncate">{before}</span>
      <SymbolCoin symbol={last.symbol} />
      {after && <span className="truncate">{after}</span>}
    </p>
  )
}
