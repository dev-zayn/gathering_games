import { CardSvg, type CardArtProps } from './CardSvg'

const RAYS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]

/** The wage envelope, unable to hold itself together. */
export function ArtGo(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      <g className="ca-go-rays" stroke="none" fill="#ffd978">
        {RAYS.map((r) => (
          <path key={r} d="M50 50 44.5 3h11Z" transform={`rotate(${String(r)} 50 50)`} />
        ))}
      </g>
      {/* Notes coming out of the top. */}
      <g className="ca-go-note ca-go-note-a">
        <g transform="rotate(-26 50 76)">
          <rect x="35" y="16" width="30" height="48" rx="3" fill="#7cc48a" />
          <circle cx="50" cy="36" r="7.5" fill="#b9e6c2" />
          <path d="M40 22h20M40 56h20" strokeWidth="1.6" />
        </g>
      </g>
      <g className="ca-go-note ca-go-note-b">
        <g transform="rotate(25 50 76)">
          <rect x="35" y="16" width="30" height="48" rx="3" fill="#6fb37e" />
          <circle cx="50" cy="36" r="7.5" fill="#b9e6c2" />
          <path d="M40 22h20M40 56h20" strokeWidth="1.6" />
        </g>
      </g>
      <g className="ca-go-note">
        <rect x="35" y="10" width="30" height="48" rx="3" fill="#8fd6a0" />
        <circle cx="50" cy="30" r="8" fill="#d8f3dd" />
        <path d="M50 25v10M47 27.5h6M47 32.5h6" strokeWidth="1.6" />
        <path d="M40 16h20M40 47h20" strokeWidth="1.6" />
      </g>
      {/* The envelope, its side split. */}
      <path d="M16 54h68l-2 38H18Z" fill="#e9d7a8" />
      <path d="M50 92H18l-2-38 34 22 34-22-2 38Z" fill="#f6e8c3" />
      <path d="M16 54l34 22 34-22" />
      <path d="M84 54 91 47l-2 11 5 3-7 4 1 7-5-3Z" fill="#e9d7a8" />
      <path d="M26 84h20" stroke="#b9a27e" />
      <circle cx="50" cy="75" r="6.5" fill="#c2281d" />
      <path d="M47.5 75h5" stroke="#ffd978" strokeWidth="1.8" />
      {/* Coins let loose. */}
      <g className="ca-go-coin">
        <circle cx="15" cy="34" r="7" fill="#e3b23c" />
        <circle cx="15" cy="34" r="3.4" fill="#ffd978" strokeWidth="1.2" />
      </g>
      <g className="ca-go-coin ca-go-coin-b">
        <circle cx="86" cy="26" r="6.4" fill="#e3b23c" />
        <circle cx="86" cy="26" r="3" fill="#ffd978" strokeWidth="1.2" />
      </g>
      <g className="ca-go-coin ca-go-coin-c">
        <circle cx="9" cy="58" r="5" fill="#e3b23c" />
      </g>
    </CardSvg>
  )
}
