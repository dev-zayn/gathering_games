// The marks a card carries in its middle and its corners, drawn round (0, 0) in
// a card of 100 × 150 units. Each is outlined in ink so it reads on any colour.

import { COLORS } from '@shared/data/deck'
import { SUIT_FILL, TONE_FILL, TONE_STROKE, type Tone } from '../lib/cards'

const INK = { stroke: 'var(--ink)', strokeLinejoin: 'round', strokeLinecap: 'round' } as const

/** No entry: the turn after this one is skipped. */
export function SkipMark({ tone }: { tone: Tone }) {
  return (
    <g fill="none">
      <circle r="17" {...INK} strokeWidth="11" />
      <path d="M -12 12 L 12 -12" {...INK} strokeWidth="11" />
      <circle r="17" className={TONE_STROKE[tone]} strokeWidth="6" />
      <path d="M -12 12 L 12 -12" className={TONE_STROKE[tone]} strokeWidth="6" strokeLinecap="round" />
    </g>
  )
}

const ARROW = 'M -4.5 13 L -4.5 -1 L -11 -1 L 0 -15 L 11 -1 L 4.5 -1 L 4.5 13 Z'

/** Two arrows passing each other: play turns the other way round the table. */
export function ReverseMark({ tone }: { tone: Tone }) {
  return (
    <g className={TONE_FILL[tone]}>
      <path d={ARROW} transform="translate(-6 -5) rotate(45)" {...INK} strokeWidth="3" />
      <path d={ARROW} transform="translate(6 5) rotate(225)" {...INK} strokeWidth="3" />
    </g>
  )
}

/** The wilds' four colours, as a wheel tilted on the table. */
export function WildWheel({ r = 30 }: { r?: number }) {
  const at = (deg: number) => {
    const rad = (deg * Math.PI) / 180
    return `${(Math.cos(rad) * r).toFixed(2)} ${(Math.sin(rad) * r).toFixed(2)}`
  }
  return (
    <g transform="rotate(-20)">
      {COLORS.map((c, i) => (
        <path key={c} d={`M 0 0 L ${at(180 + i * 90)} A ${String(r)} ${String(r)} 0 0 1 ${at(270 + i * 90)} Z`} className={SUIT_FILL[c]} />
      ))}
      <circle r={r} fill="none" {...INK} strokeWidth="3" />
      <path d={`M ${String(-r)} 0 H ${String(r)} M 0 ${String(-r)} V ${String(r)}`} {...INK} strokeWidth="2" />
    </g>
  )
}

/** A pencil: the blank card, whose rule the table wrote before the deal. */
export function PencilMark() {
  return (
    <g transform="rotate(-40)" {...INK} strokeWidth="2.5">
      <rect x="-6" y="-24" width="12" height="7" rx="2" className="fill-suit-red" />
      <rect x="-6" y="-17" width="12" height="27" className="fill-gold" />
      <path d="M -6 10 L 6 10 L 0 22 Z" className="fill-cream" />
      <path d="M -2 18 L 2 18 L 0 22 Z" className="fill-ink" />
    </g>
  )
}
