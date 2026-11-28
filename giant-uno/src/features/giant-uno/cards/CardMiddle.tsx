import type { UnoCard } from '@shared/protocol'
import { TONE_FILL } from '../lib/cards'
import { PencilMark, ReverseMark, SkipMark, WildWheel } from './marks'

const INK = { stroke: 'var(--ink)', strokeLinejoin: 'round', paintOrder: 'stroke' } as const

/** The card's middle: a white disc and its number or mark, big. */
export function CardMiddle({ card }: { card: UnoCard }) {
  const tone = card.color ?? 'paper'
  const fill = TONE_FILL[tone]
  return (
    <g transform="translate(50 75)">
      {card.kind === 'wild' || card.kind === 'wild4' ? (
        <WildWheel r={33} />
      ) : (
        <circle r="33" className="fill-paper" stroke="var(--ink)" strokeWidth="2" />
      )}
      {card.kind === 'number' && <Big text={String(card.value)} fill={fill} size={62} underline={card.value === 6 || card.value === 9} />}
      {card.kind === 'draw2' && <Big text="+2" fill={fill} size={48} />}
      {card.kind === 'wild4' && <Big text="+4" fill="fill-paper" size={50} />}
      {card.kind === 'skip' && <SkipMark tone={tone} />}
      {card.kind === 'reverse' && <ReverseMark tone={tone} />}
      {card.kind === 'custom' && (
        <>
          <circle r="27" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="4 4" />
          <PencilMark />
        </>
      )}
    </g>
  )
}

interface BigProps {
  text: string
  fill: string
  size: number
  /** 6 and 9 carry a bar under them, so the card reads the same both ways up. */
  underline?: boolean
}

/** A number or a «+2» in the card's colour, outlined in ink and leaning forward. */
function Big({ text, fill, size, underline = false }: BigProps) {
  return (
    <g transform="skewX(-8)">
      <text y={size * 0.34} textAnchor="middle" fontSize={size} strokeWidth={size * 0.12} className={`font-display ${fill}`} {...INK}>
        {text}
      </text>
      {underline && <rect x="-11" y={size * 0.42} width="22" height="5" rx="2" className={fill} stroke="var(--ink)" strokeWidth="2" />}
    </g>
  )
}
