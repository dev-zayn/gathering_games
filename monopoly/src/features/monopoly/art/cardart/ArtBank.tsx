import { CardSvg, type CardArtProps } from './CardSvg'

/** The teller's slip, one line circled in red, and a teller who has decided not to say anything. */
export function ArtBank(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The teller behind the grille. */}
      <circle cx="50" cy="60" r="18" fill="#e8b183" />
      <path d="M32 58c-1-14 8-20 18-20s19 6 18 20c-3-6-7-9-18-9s-15 3-18 9Z" fill="#2a1c10" />
      <g className="ca-bank-grin">
        <path d="M38 64c6 3 18 3 24 0-1 8-6 11-12 11s-11-3-12-11Z" fill="#fff" />
        <path d="M44 65.5v7M50 66v9M56 65.5v7" strokeWidth="1.3" />
      </g>
      <path d="M40 57c1.5-2.4 5-2.4 6.5 0M53.5 57c1.5-2.4 5-2.4 6.5 0" strokeWidth="2.2" />
      {/* The counter and the slip laid on it. */}
      <path d="M6 82h88v12H6Z" fill="#8a5a34" />
      <path d="M6 82h88" strokeWidth="2.8" />
      <g transform="rotate(4 50 28)">
        <path d="M26 6h48v42l-4-3-4 3-4-3-4 3-4-3-4 3-4-3-4 3-4-3-4 3-4-3Z" fill="#fbf4df" />
        <path d="M26 6h48v8H26Z" fill="#59c3e8" />
        <g stroke="#6b5536" strokeWidth="2">
          <path d="M32 21h20M60 21h8M32 29h16M60 29h8M32 37h22M60 37h8" />
        </g>
        {/* The mistake. */}
        <g className="ca-bank-circle">
          <ellipse cx="62" cy="29" rx="11" ry="6.4" stroke="#c2281d" strokeWidth="2.6" transform="rotate(-7 62 29)" />
          <path d="M51 25c-2 4 0 9 6 10" stroke="#c2281d" strokeWidth="1.4" />
        </g>
      </g>
      {/* A coin that should not be there. */}
      <g className="ca-bank-coin">
        <circle cx="84" cy="74" r="7" fill="#e3b23c" />
        <circle cx="84" cy="74" r="3.2" fill="#ffd978" strokeWidth="1.2" />
      </g>
    </CardSvg>
  )
}
