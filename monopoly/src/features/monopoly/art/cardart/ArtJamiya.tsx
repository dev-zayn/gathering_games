import { CardSvg, type CardArtProps } from './CardSvg'

const HANDS = [
  { turn: 0, sleeve: '#2bb3b1', skin: '#e8b183' },
  { turn: 72, sleeve: '#e0559a', skin: '#c98a5c' },
  { turn: 144, sleeve: '#23222c', skin: '#e8b183' },
  { turn: 216, sleeve: '#7a4bd1', skin: '#d9a070' },
  { turn: 288, sleeve: '#d8342c', skin: '#c98a5c' },
]

/** The neighbours round the tray, seen from above: this month, it is your turn. */
export function ArtJamiya(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      <circle cx="50" cy="50" r="46" fill="#fbe7b0" stroke="none" />
      <circle cx="50" cy="50" r="26" fill="#e3b23c" />
      <circle cx="50" cy="50" r="21" fill="#ffd978" strokeWidth="1.5" />
      {HANDS.map((h) => (
        <g key={h.turn} transform={`rotate(${String(h.turn)} 50 50)`}>
          <path d="M42 99 43 78h14l1 21Z" fill={h.sleeve} />
          <path d="M43 80h14" stroke="#ffd978" strokeWidth="2.8" />
          <path d="M43.5 76h13" stroke="#e3b23c" strokeWidth="2" />
          <path d="M44 76c-1-5-1-9 1-13 1-2 3-1 3 1l0-4c0-2 3-2 3 0v3c0-2 3-2 3 0v3c1-1 2 0 2 2 0 3 0 5-1 8Z" fill={h.skin} strokeWidth="1.8" />
        </g>
      ))}
      {/* The takings going round. */}
      <g className="ca-jamiya-ring">
        <rect x="35" y="41" width="30" height="18" rx="2" fill="#7cc48a" transform="rotate(20 50 50)" />
        <rect x="35" y="41" width="30" height="18" rx="2" fill="#8fd6a0" transform="rotate(-14 50 50)" />
        <circle cx="50" cy="50" r="5.4" fill="#d8f3dd" />
      </g>
    </CardSvg>
  )
}
