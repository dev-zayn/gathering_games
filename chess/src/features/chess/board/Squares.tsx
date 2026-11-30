import { cellOf, isLight } from './geometry'

const SQUARES = Array.from({ length: 64 }, (_, sq) => sq)
const FILES = 'abcdefgh'

/** The 64 squares of maple and walnut, one drawing, with the letters and numbers on the edge. */
export function Squares({ flip, coords }: { flip: boolean; coords: boolean }) {
  return (
    <svg viewBox="0 0 800 800" aria-hidden className="absolute inset-0 size-full" shapeRendering="crispEdges">
      {SQUARES.map((sq) => {
        const { col, row } = cellOf(sq, flip)
        return <rect key={sq} x={col * 100} y={row * 100} width="100" height="100" className={isLight(sq) ? 'fill-square-light' : 'fill-square-dark'} />
      })}
      {/* A faint grain across the wood. */}
      <rect width="800" height="800" fill="url(#grain)" opacity="0.5" />
      <defs>
        <pattern id="grain" width="800" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 4h800M0 10h800" stroke="#5a3820" strokeOpacity="0.05" strokeWidth="1.2" />
        </pattern>
      </defs>
      {coords &&
        Array.from({ length: 8 }, (_, i) => {
          const file = flip ? 7 - i : i
          const rank = flip ? i + 1 : 8 - i
          // The letters sit in the bottom row, the numbers in the left column, in the other square's colour.
          const fileSq = flip ? 56 + file : file
          const rankSq = (rank - 1) * 8 + (flip ? 7 : 0)
          return (
            <g key={i} className="font-sans" fontSize="22" fontWeight="700">
              <text x={i * 100 + 97} y="795" textAnchor="end" className={isLight(fileSq) ? 'fill-square-dark' : 'fill-square-light'}>
                {FILES[file]}
              </text>
              <text x="5" y={i * 100 + 23} className={isLight(rankSq) ? 'fill-square-dark' : 'fill-square-light'}>
                {rank}
              </text>
            </g>
          )
        })}
    </svg>
  )
}
