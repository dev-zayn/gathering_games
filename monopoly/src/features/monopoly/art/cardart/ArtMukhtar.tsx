import { CardSvg, type CardArtProps } from './CardSvg'

/** The new mukhtar in his sidara, chin up, with the only stamp in the neighbourhood. */
export function ArtMukhtar(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      <circle cx="50" cy="52" r="42" fill="#f7d98a" stroke="none" />
      {/* Suit, shirt, tie, the medal he gave himself. */}
      <path d="M12 96c0-18 12-30 32-31 22-1 38 12 38 31Z" fill="#1b3278" />
      <path d="M36 66 46 80l10-14Z" fill="#fbf4df" />
      <path d="M46 72l-3 8 3 12 3-12Z" fill="#c2281d" />
      <path d="M36 66l-6 8 12 12M56 66l6 8-12 12" fill="#24408f" />
      <circle cx="66" cy="82" r="3.4" fill="#e3b23c" strokeWidth="1.5" />
      {/* The head, tipped back with pride. */}
      <g transform="rotate(-5 46 40)">
        <path d="M30 34c0 18 7 30 16 30s16-12 16-30Z" fill="#e0a578" />
        <path d="M30 40c-3-1-5 1-5 4s3 5 6 4M62 40c3-1 5 1 5 4s-3 5-6 4" fill="#d09468" />
        {/* The eyes shut, the brow up. */}
        <path d="M34 38c2 1.8 5 1.8 7 0M51 38c2 1.8 5 1.8 7 0" strokeWidth="2.2" />
        <path d="M33 32c2-1.6 6-2 9 0M50 32c3-2 7-1.6 9 0" strokeWidth="2.8" />
        <path d="M46 38c-1 3-2 6 0 7" strokeWidth="1.8" />
        <g className="ca-mukhtar-tache">
          <path d="M46 47c-5-2-13-3-20 2 2 3 4 4 8 4 5 0 9-1 12-3 3 2 7 3 12 3 4 0 6-1 8-4-7-5-15-4-20-2Z" fill="#2a1c10" />
        </g>
        <path d="M42 56c3 1.6 5 1.6 8 0" strokeWidth="1.8" />
        {/* The sidara: black, boat-shaped, its soft ends up and its crease dipping between them. */}
        <path d="M27 31c-1.5-7-.5-14 3-18 5 3.5 11 5.5 16 5.5s11-2.5 16-6.5c3.5 4.5 5 12 4 19-6-5-13-8-20-8s-13 3-19 8Z" fill="#23222c" />
        <path d="M30 13c5 3.5 11 5.5 16 5.5s11-2.5 16-6.5" stroke="#55535f" strokeWidth="1.8" />
        <circle cx="46" cy="24.5" r="1.9" fill="#e3b23c" stroke="none" />
      </g>
      {/* The stamp held up. */}
      <g className="ca-mukhtar-stamp">
        <path d="M82 78c0-6-1-12-2-16" strokeWidth="9" />
        <path d="M82 78c0-6-1-12-2-16" strokeWidth="5" stroke="#1b3278" />
        <circle cx="80" cy="56" r="6" fill="#e0a578" />
        <path d="M78 46c-1-3 0-5 2-7 2 2 3 4 2 7Z" fill="#8a5a34" />
        <circle cx="80" cy="35" r="5.4" fill="#a86a3e" />
        <path d="M73 46h14v7H73Z" fill="#6b4a2a" />
        <path d="M71 53h18v4H71Z" fill="#c2281d" />
      </g>
    </CardSvg>
  )
}
