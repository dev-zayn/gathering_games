import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, str } from './ink'

// The four upper storeys; each row's windows stand on the owner-coloured balcony line.
const FLOORS = [32, 45, 58, 71] as const
const COLUMNS = [19, 36.5, 54] as const
const DARK_WHEN_LIT = new Set(['45-36.5', '58-54', '32-19'])

/** A proud Baghdad hotel, five storeys, a sign box on its roof with a blinking lamp, feet at y=97.
 *  `color` tints the sign, balconies and door (its owner), `lit` turns the windows on. */
export function Hotel({
  color = '#c2281d',
  lit = false,
  className,
  style,
}: {
  color?: string
  lit?: boolean
  className?: string
  style?: CSSProperties
}) {
  const pane = lit ? '#ffd978' : '#2c3a5c'
  const off = '#2c3a5c'
  const sidePane = lit ? '#f0b94a' : '#223052'
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the sign box on its legs, stars instead of words */}
        <path d="M26 26V18M60 26V18" fill="none" strokeWidth={3.5} />
        <path d="M18 5H66Q68 5 68 7V17Q68 19 66 19H18Q16 19 16 17V7Q16 5 18 5Z" fill={color} />
        <path d="M20 8H64V16H20Z" fill="#fff4d9" stroke="none" opacity={0.18} />
        <path
          d="M26 8.5L27.3 11H30L27.8 12.8L28.7 15.5L26 13.9L23.3 15.5L24.2 12.8L22 11H24.7ZM42 8.5L43.3 11H46L43.8 12.8L44.7 15.5L42 13.9L39.3 15.5L40.2 12.8L38 11H40.7ZM58 8.5L59.3 11H62L59.8 12.8L60.7 15.5L58 13.9L55.3 15.5L56.2 12.8L54 11H56.7Z"
          fill="#ffd978"
          strokeWidth={1.2}
        />
        {/* the lamp on the sign's corner */}
        <path d="M76 26V12" fill="none" strokeWidth={3} />
        <circle cx={76} cy={9} r={4.5} fill="#8a1d16" strokeWidth={2.2} />
        <circle className="pr-hotel-lamp" cx={76} cy={9} r={4.5} fill="#ff6a58" strokeWidth={2.2} />
        {/* the roof */}
        <path d="M12 30L32 23H92L72 30Z" fill="#f3d9a6" />
        <path d="M20 28.5L34 24.5H82L70 28.5Z" fill="#7b4c26" stroke="none" />
        {/* the side wall */}
        <path d="M72 30L92 23V91L72 97Z" fill="#b98b52" />
        <path d="M72 44L92 38M72 57L92 51.5M72 70L92 64.5M72 83L92 77.5" fill="none" stroke="#8f6a3a" strokeWidth={2} />
        {FLOORS.map((y) => (
          <path key={y} d={str`M77 ${y + 0.5}L86 ${y - 2}V${y + 6.5}L77 ${y + 9}Z`} fill={sidePane} strokeWidth={2} />
        ))}
        {/* the front wall */}
        <path d="M12 30H72V97H12Z" fill="#e8c48a" />
        <path d="M12 30H72V34H12Z" fill="#f3d9a6" stroke="none" />
        <path d="M12 30H72V34H12Z" fill="none" />
        {/* windows, row by row */}
        {FLOORS.map((y) =>
          COLUMNS.map((x) => (
            <path
              key={str`${y}-${x}`}
              d={str`M${x} ${y + 8.5}V${y + 3}Q${x} ${y} ${x + 5.5} ${y}Q${x + 11} ${y} ${x + 11} ${y + 3}V${y + 8.5}Z`}
              fill={DARK_WHEN_LIT.has(str`${y}-${x}`) ? off : pane}
              strokeWidth={2}
            />
          )),
        )}
        {/* balcony lines */}
        {FLOORS.map((y) => (
          <path key={y} d={str`M15 ${y + 10.5}H69`} fill="none" strokeWidth={4.8} />
        ))}
        {FLOORS.map((y) => (
          <path key={y} d={str`M15 ${y + 10.5}H69`} fill="none" stroke={color} strokeWidth={2.2} />
        ))}
        {/* the arched ground floor */}
        <path d="M12 84H72V97H12Z" fill="#d6ad6f" />
        <path d="M16 97V88Q16 84 21 84Q26 84 26 88V97Z" fill={pane} strokeWidth={2} />
        <path d="M58 97V88Q58 84 63 84Q68 84 68 88V97Z" fill={pane} strokeWidth={2} />
        <path d="M31 97V87Q31 82.5 42 82.5Q53 82.5 53 87V97Z" fill={color} strokeWidth={2.2} />
        <path d="M42 83V97" fill="none" strokeWidth={2} />
        <path d="M38.5 90V92M45.5 90V92" fill="none" stroke="#ffd978" strokeWidth={2} />
        <path d="M9 97H75" fill="none" strokeWidth={3.5} />
      </g>
    </svg>
  )
}
