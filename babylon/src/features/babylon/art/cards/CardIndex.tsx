import { SUIT_INK } from '../palette'
import { INDEX, RANK_LABEL } from './layout'
import { SUIT_PATH } from './suits'
import type { Rank, Suit } from '@shared/run/types'

export const RANK_FONT = 'Reem Kufi, IBM Plex Sans Arabic, sans-serif'

/** A corner index (the rank over its suit's mark), top-right; `flip` turns it to the bottom-left. */
export function CardIndex({ rank, suit, flip = false }: { rank: Rank; suit: Suit; flip?: boolean }) {
  const label = RANK_LABEL[rank]
  const { glyph } = INDEX
  return (
    <g transform={flip ? 'rotate(180 50 70)' : undefined}>
      <text
        x={INDEX.x}
        y={INDEX.baseline}
        fontFamily={RANK_FONT}
        fontWeight={700}
        fontSize={INDEX.size}
        textAnchor="middle"
        fill={SUIT_INK[suit]}
        {...(label.length > 1 ? { textLength: 25, lengthAdjust: 'spacingAndGlyphs' } : {})}
      >
        {label}
      </text>
      <path
        d={SUIT_PATH[suit]}
        fill={SUIT_INK[suit]}
        transform={`translate(${String(glyph.x)} ${String(glyph.y)}) scale(${String(glyph.size / 24)})`}
      />
    </g>
  )
}
