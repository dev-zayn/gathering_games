import { symbolGlyph, symbolName } from '@/lib/symbols'
import { cn } from '@/lib/utils'

/** One of the trays' things on a little brass coin, for a line of words («لگطتها! ⟨…⟩»). */
export function SymbolCoin({ symbol, className }: { symbol: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label={symbolName(symbol)}
      className={cn('inline-grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-brass-lit text-20 leading-none shadow-sticker-sm', className)}
    >
      {symbolGlyph(symbol)}
    </span>
  )
}
