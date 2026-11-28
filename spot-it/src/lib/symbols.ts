import { SYMBOLS } from '@shared/data/spot-symbols'

/** Symbol `i` (its number on the wire) as the emoji a tray shows. */
export const symbolGlyph = (i: number): string => SYMBOLS[i]?.glyph ?? '؟'

/** The Arabic name of symbol `i`, for a screen reader and the catch line. */
export const symbolName = (i: number): string => SYMBOLS[i]?.name ?? '؟'
