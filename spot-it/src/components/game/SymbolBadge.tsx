import { symbolGlyph, symbolName } from '@/lib/symbols'
import { cn } from '@/lib/utils'

/** One symbol in a little lit ring, for a line of words («لگطتها! ⟨…⟩»). */
export function SymbolBadge({ symbol, className }: { symbol: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label={symbolName(symbol)}
      className={cn('inline-grid size-9 shrink-0 place-items-center rounded-full border-2 border-coin bg-screen text-20 leading-none shadow-pixel', className)}
    >
      {symbolGlyph(symbol)}
    </span>
  )
}
