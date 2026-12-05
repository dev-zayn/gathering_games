import { ARROWS, CELLS, HOMES, STARS, U, YARDS } from './board-print'
import { CARD, CARD_DEEP, INK, TONES, WHITE, starPath } from './palette'

/**
 * The printed board: an ivory card, a colour's yard in each corner, the cross's squares
 * with each start in its colour and a star on each safe square, the home columns
 * running to the centre's four triangles. Turned `turns` quarter turns anticlockwise,
 * so this phone's colour sits at the bottom left. Still: nothing on it moves.
 */
export function BoardPrint({ turns }: { turns: number }) {
  return (
    <svg viewBox="0 0 150 150" aria-hidden className="art block size-full">
      <g transform={`rotate(${String(-90 * turns)} 75 75)`}>
        <rect width="150" height="150" fill={CARD} />
        {YARDS.map(({ colour, x, y }) => (
          <g key={colour}>
            <rect x={x} y={y} width={6 * U} height={6 * U} fill={TONES[colour].base} stroke={INK} strokeWidth="0.8" />
            <rect x={x + 7} y={y + 7} width={46} height={46} rx="5" fill={WHITE} stroke={INK} strokeWidth="0.8" />
            <rect x={x + 7} y={y + 47} width={46} height={6} rx="3" fill={CARD_DEEP} opacity="0.7" />
            {[
              [20, 20],
              [40, 20],
              [20, 40],
              [40, 40],
            ].map(([dx = 0, dy = 0]) => (
              <circle key={`${String(dx)}-${String(dy)}`} cx={x + dx} cy={y + dy} r="6.6" fill={TONES[colour].tint} stroke={TONES[colour].base} strokeWidth="2" />
            ))}
          </g>
        ))}
        {CELLS.map((c) => (
          <rect key={`${String(c.x)}-${String(c.y)}`} x={c.x} y={c.y} width={U} height={U} fill={c.fill} stroke={INK} strokeWidth="0.5" />
        ))}
        {STARS.map((s) => (
          <path key={`${String(s.x)}-${String(s.y)}`} d={starPath(s.x, s.y + 0.3, 3.9, 1.7)} fill={s.onColour ? WHITE : CARD_DEEP} stroke={s.onColour ? 'none' : INK} strokeWidth="0.5" strokeLinejoin="round" />
        ))}
        {ARROWS.map((a) => (
          <path key={a.colour} d="M-3.2 -1.4H0.6V-3.4L3.8 0L0.6 3.4V1.4H-3.2Z" transform={`translate(${String(a.x)} ${String(a.y)}) rotate(${String(a.deg)})`} fill={TONES[a.colour].base} stroke={INK} strokeWidth="0.4" strokeLinejoin="round" />
        ))}
        {HOMES.map((h) => (
          <polygon key={h.colour} points={h.points} fill={TONES[h.colour].base} stroke={INK} strokeWidth="0.6" strokeLinejoin="round" />
        ))}
        <rect x="0.6" y="0.6" width="148.8" height="148.8" fill="none" stroke={INK} strokeWidth="1.2" />
      </g>
    </svg>
  )
}
