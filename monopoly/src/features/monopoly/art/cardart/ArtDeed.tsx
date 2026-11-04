import { CardSvg, type CardArtProps } from './CardSvg'

/** The last instalment: the loan paper, a tick you could park on, nothing owed. */
export function ArtDeed(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* Confetti. */}
      <g className="ca-deed-bit">
        <rect x="8" y="16" width="6" height="6" rx="1" fill="#e0559a" transform="rotate(20 11 19)" strokeWidth="1.4" />
        <rect x="88" y="66" width="6" height="6" rx="1" fill="#59c3e8" transform="rotate(-18 91 69)" strokeWidth="1.4" />
      </g>
      <g className="ca-deed-bit ca-deed-bit-b">
        <circle cx="90" cy="18" r="3.4" fill="#e3b23c" strokeWidth="1.4" />
        <circle cx="9" cy="72" r="3.4" fill="#2bb3b1" strokeWidth="1.4" />
      </g>
      {/* The paper. */}
      <g transform="rotate(-5 50 50)">
        <path d="M20 8h60a3 3 0 0 1 3 3v76l-6-4-6 4-7-4-6 4-7-4-7 4-6-4-6 4-7-4-6 4V11a3 3 0 0 1 3-3Z" fill="#fbf4df" />
        <path d="M17 11a3 3 0 0 1 3-3h60a3 3 0 0 1 3 3v8H17Z" fill="#c8553d" />
        <path d="M26 13.5h48" stroke="#ffd978" strokeWidth="2.4" />
        <g stroke="#b9a27e" strokeWidth="2">
          <path d="M26 28h48M26 37h40M26 46h46M26 55h34M26 64h44" />
        </g>
      </g>
      {/* The registrar's red ring in the corner. */}
      <g transform="rotate(-14 70 72)">
        <circle cx="70" cy="72" r="11" stroke="#c2281d" strokeWidth="2.4" />
        <circle cx="70" cy="72" r="7" stroke="#c2281d" strokeWidth="1.4" />
      </g>
      {/* The tick. */}
      <g className="ca-deed-tick">
        <path d="M24 50 40 68 74 24" strokeWidth="15" />
        <path d="M24 50 40 68 74 24" stroke="#1f9d55" strokeWidth="10" />
        <path d="M24 49 40 66 72 25" stroke="#5fe39a" strokeWidth="2.4" />
      </g>
    </CardSvg>
  )
}
