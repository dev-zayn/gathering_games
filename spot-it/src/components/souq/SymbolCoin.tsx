import { drawSymbol, symbolName } from '@/art/symbols'
import { cn } from '@/lib/utils'

/** One of the market's things on a little brass coin, for a line of words («لگطتها! ⟨…⟩»). */
export function SymbolCoin({ symbol, className }: { symbol: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label={symbolName(symbol)}
      className={cn('inline-grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-brass-lit shadow-sticker-sm', className)}
    >
      {drawSymbol(symbol, { className: 'size-7' }) ?? <span className="font-sign text-12">{symbolName(symbol)}</span>}
    </span>
  )
}
