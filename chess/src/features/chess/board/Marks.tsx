import type { Move, Square } from '@shared/chess/types'
import { cellOf } from './geometry'

interface Props {
  flip: boolean
  last: { from: Square; to: Square } | null
  selected: Square | null
  /** Where the picked-up piece may go. */
  targets: readonly Move[]
  hint: { from: Square; to: Square } | null
}

const box = (sq: Square, flip: boolean) => {
  const { col, row } = cellOf(sq, flip)
  return { x: col * 100, y: row * 100 }
}

/** What lies on the squares under the pieces: the last move in brass, the picked-up piece and its moves in the glaze, a hint's arrow. */
export function Marks({ flip, last, selected, targets, hint }: Props) {
  return (
    <svg viewBox="0 0 800 800" aria-hidden className="pointer-events-none absolute inset-0 size-full">
      {last &&
        [last.from, last.to].map((sq) => {
          const { x, y } = box(sq, flip)
          return <rect key={`last-${String(sq)}`} x={x} y={y} width="100" height="100" fill="#e0a83a" opacity="0.42" />
        })}
      {selected !== null && (
        <rect {...box(selected, flip)} width="100" height="100" fill="#2fa89b" opacity="0.55" />
      )}
      {targets.map((m) => {
        const { x, y } = box(m.to, flip)
        return m.captured ? (
          <circle key={m.uci} cx={x + 50} cy={y + 50} r="44" fill="none" stroke="#17645c" strokeOpacity="0.62" strokeWidth="8" />
        ) : (
          <circle key={m.uci} cx={x + 50} cy={y + 50} r="15" fill="#17645c" opacity="0.55" />
        )
      })}
      {hint && <HintArrow from={box(hint.from, flip)} to={box(hint.to, flip)} />}
    </svg>
  )
}

function HintArrow({ from, to }: { from: { x: number; y: number }; to: { x: number; y: number } }) {
  const x1 = from.x + 50
  const y1 = from.y + 50
  const x2 = to.x + 50
  const y2 = to.y + 50
  const len = Math.hypot(x2 - x1, y2 - y1)
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return (
    <g transform={`translate(${String(x1)} ${String(y1)}) rotate(${String(angle)})`} opacity="0.85">
      <path d={`M0 -9H${String(len - 34)}V-24L${String(len)} 0L${String(len - 34)} 24V9H0Z`} fill="#2fa89b" stroke="#0b1c1e" strokeWidth="3" strokeLinejoin="round" />
    </g>
  )
}
