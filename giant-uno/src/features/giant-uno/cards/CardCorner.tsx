import type { UnoCard } from '@shared/protocol'
import { PencilMark, ReverseMark, SkipMark, WildWheel } from './marks'

const INK = { stroke: 'var(--ink)', strokeLinejoin: 'round', paintOrder: 'stroke' } as const

/** A corner's index: the number, «+2», «+4» or the mark small, white on the colour, so a fanned hand still reads. */
export function CardCorner({ card, transform }: { card: UnoCard; transform: string }) {
  const text = card.kind === 'number' ? String(card.value) : card.kind === 'draw2' ? '+2' : card.kind === 'wild4' ? '+4' : null
  return (
    <g transform={transform}>
      {text !== null ? (
        <g transform="skewX(-8)">
          <text y="8" textAnchor="middle" fontSize="24" strokeWidth="3.5" className="font-display fill-paper" {...INK}>
            {text}
          </text>
          {(card.value === 6 || card.value === 9) && card.kind === 'number' && <rect x="-5" y="11" width="10" height="3" rx="1" className="fill-paper" stroke="var(--ink)" strokeWidth="1.2" />}
        </g>
      ) : (
        <g transform="scale(0.42)">
          {card.kind === 'skip' && <SkipMark tone="paper" />}
          {card.kind === 'reverse' && <ReverseMark tone="paper" />}
          {card.kind === 'wild' && <WildWheel r={20} />}
          {card.kind === 'custom' && <PencilMark />}
        </g>
      )}
    </g>
  )
}
