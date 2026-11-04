import { CardSvg, type CardArtProps } from './CardSvg'

/** A street stall doing well: oranges, pomegranates, a very pleased man, a tin that keeps filling. */
export function ArtStall(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* Posts and the seller. */}
      <path d="M14 26v62M86 26v62" strokeWidth="3.4" stroke="#6b4a2a" />
      <circle cx="50" cy="42" r="10" fill="#e8b183" />
      <path d="M40 40c0-7 4-10 10-10s10 3 10 10c-6-3-14-3-20 0Z" fill="#fbf4df" />
      <path d="M44 41.5h2.5M53.5 41.5H56" strokeWidth="2.2" />
      <path d="M43 46c3 2 11 2 14 0-2 4-12 4-14 0Z" fill="#2a1c10" />
      <path d="M46 49c2 2 6 2 8 0" strokeWidth="1.6" />
      <path d="M35 60c1-6 8-9 15-9s14 3 15 9Z" fill="#1f9d55" />
      {/* The striped awning. */}
      <path d="M8 26 14 8h72l6 18Z" fill="#fbf4df" />
      <path d="M20 8 16 26h13l3-18ZM44 8 43 26h14l-1-18ZM68 8l3 18h13L80 8Z" fill="#d8342c" />
      <path d="M8 26 14 8h72l6 18Z" />
      <path d="M8 26a6.5 6.5 0 0 0 14 0 6.5 6.5 0 0 0 14 0 7 7 0 0 0 14 0 7 7 0 0 0 14 0 6.5 6.5 0 0 0 14 0 6.5 6.5 0 0 0 14 0Z" fill="#fff4d9" />
      {/* The table of fruit. */}
      <path d="M8 62h84v8H8Z" fill="#c98a4b" />
      <path d="M12 70h76v20H12Z" fill="#8a5a34" />
      <path d="M12 77h76M12 84h76" strokeWidth="1.5" />
      <circle cx="18" cy="56" r="5.5" fill="#f08a24" />
      <circle cx="29" cy="56" r="5.5" fill="#f08a24" />
      <circle cx="24" cy="48" r="5.5" fill="#f5a23c" />
      <circle cx="61" cy="56" r="5.5" fill="#c2281d" />
      <path d="M61 50.5V48" />
      <circle cx="71" cy="56" r="5.5" fill="#d8342c" />
      <path d="M71 50.5V48" />
      {/* The tin, and the coins hopping into it. */}
      <path d="M78 62V50c0-1.5 12-1.5 12 0v12Z" fill="#59c3e8" />
      <path d="M78 50c0-2 12-2 12 0s-12 2-12 0Z" fill="#2a1c10" />
      <g className="ca-stall-coin">
        <circle cx="81" cy="42" r="3.8" fill="#e3b23c" />
      </g>
      <g className="ca-stall-coin ca-stall-coin-b">
        <circle cx="87.5" cy="36" r="3.8" fill="#ffd978" />
      </g>
      {/* The takings on the kerb. */}
      <circle cx="30" cy="92" r="4" fill="#e3b23c" />
      <circle cx="70" cy="92" r="4" fill="#ffd978" />
    </CardSvg>
  )
}
