import { CardSvg, type CardArtProps } from './CardSvg'

/** Grandfather's hand, his beads, a note straight from the bank's first box, and a hand already open. */
export function ArtEidiya(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      <circle cx="50" cy="50" r="46" fill="#fbe7b0" stroke="none" />
      {/* The grandfather's arm, in his white sleeve. */}
      <path d="M100 2 68 8l-8 18 22 12 18-10Z" fill="#fbf4df" />
      <path d="M60 26l22 12" strokeWidth="3" />
      <path d="M62 24C54 26 44 30 38 34c-4 2-4 7 1 7l3 0-1 2c-1 4 3 5 6 3l-1 2c0 3 3 4 6 2l5-3 4 1c6 1 13-2 16-8 2-4 2-7 1-10Z" fill="#b57a4e" />
      {/* The years. */}
      <path d="M60 30c2 1 4 1 6 0M58 35c2 1.4 5 1.4 7 .4M66 40c2 .6 4 .4 6-.6M44 39l6-3M50 44l6-3M54 47l4-2" strokeWidth="1.4" stroke="#6e4524" />
      {/* The beads. */}
      <g className="ca-eidiya-beads">
        <path d="M76 38c-4 8-4 14-1 20" strokeWidth="1.2" />
        <g fill="#c2281d" strokeWidth="1.3">
          <circle cx="75" cy="44" r="2.2" />
          <circle cx="73.5" cy="49" r="2.2" />
          <circle cx="74" cy="54" r="2.2" />
          <circle cx="75.5" cy="59" r="2.2" />
        </g>
        <path d="M75.5 61v5" stroke="#e3b23c" strokeWidth="2" />
      </g>
      {/* The note, so new it hurts. */}
      <g className="ca-eidiya-note">
        <g transform="rotate(-28 40 54)">
          <rect x="19" y="42" width="44" height="24" rx="2" fill="#8fd6a0" />
          <path d="M19 54h44" stroke="#7cc48a" strokeWidth="1.2" />
          <circle cx="41" cy="54" r="7" fill="#d8f3dd" />
          <path d="M41 50v8" strokeWidth="1.5" />
          <path d="M23 46h5M54 62h5" strokeWidth="1.5" />
        </g>
      </g>
      {/* The child's small hand, in a new Eid sleeve. */}
      <path d="M2 94 6 72l20 4-4 22Z" fill="#e0559a" />
      <path d="M6 74l20 4" stroke="#ffd978" strokeWidth="3" />
      <path d="M8 72c2-7 7-11 12-13 2-1 4 1 2 3l-2 2 7-5c2-1.4 4 1 2 3l-4 4 6-2c2-.6 3 2 1 3l-5 3c1 1.5 0 4-2 5-3 2-6 2-9 1Z" fill="#f0bd92" />
      {/* Crisp. */}
      <path className="ca-eidiya-glint" d="M18 22c.8 4 1.6 4.8 6 6-4.4 1.2-5.2 2-6 6-.8-4-1.6-4.8-6-6 4.4-1.2 5.2-2 6-6Z" fill="#fff4b8" strokeWidth="1.5" />
    </CardSvg>
  )
}
