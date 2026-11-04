import { CardSvg, type CardArtProps } from './CardSvg'

/** The family by the waterfall at Gali Ali Beg: father, mother, the boy, the tea. */
export function ArtFalls(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      <rect x="4" y="5" width="92" height="90" rx="16" fill="#cdeef2" stroke="none" />
      {/* The water, running behind the ledge. */}
      <rect x="43" y="14" width="24" height="46" fill="#59c3e8" stroke="none" />
      <g className="ca-falls-stream" stroke="#e9fbff" strokeWidth="2.2" strokeDasharray="7 7">
        <path d="M48 4v60M55 -2v66M62 4v60" />
      </g>
      {/* The rock it falls out of. */}
      <path d="M5 62V22C5 12 12 6 20 6h60c9 0 15 6 15 16v40H67V24c-3-5-21-5-24 0v38Z" fill="#a9825a" />
      <path d="M5 62V40l12-6 10 8 16-4v24ZM67 62V38l14 6 14-8v26Z" fill="#8a6644" stroke="none" />
      <path d="M5 21C5 11 12 6 20 6h60c9 0 15 5 15 15-6 4-12 2-16 0-5 3-11 3-14 0-5 3-23 3-28 0-5 3-11 3-14 0-4 3-11 3-18 0Z" fill="#4fae62" />
      {/* The pool and its foam. */}
      <path d="M30 60h50c3 5-1 10-7 10H36c-6 0-9-5-6-10Z" fill="#59c3e8" />
      <g className="ca-falls-foam">
        <ellipse cx="55" cy="60" rx="17" ry="4.4" fill="#f4fdff" />
      </g>
      {/* Grass and the rug. */}
      <path d="M4 79c0-6 16-13 30-10 12 3 30 3 40 1 10-1 22 2 22 8v3a14 14 0 0 1-14 14H18A14 14 0 0 1 4 81Z" fill="#6cc07a" />
      <path d="M14 90 24 74h50l10 16Z" fill="#c2281d" />
      <path d="M21 85h57" stroke="#ffd978" strokeWidth="1.8" />
      {/* Father. */}
      <path d="M21 80c0-9 3-15 9-15s9 6 9 15Z" fill="#1b3278" />
      <circle cx="30" cy="58" r="6.4" fill="#e8b183" />
      <path d="M23.6 56c1-6 12-6 13 0Z" fill="#fbf4df" />
      <path d="M26.5 61c2 1 5 1 7 0" strokeWidth="1.8" />
      {/* Mother. */}
      <path d="M42 81c0-8 2-13 8-13s8 5 8 13Z" fill="#7a4bd1" />
      <circle cx="50" cy="63" r="5.8" fill="#e8b183" />
      <path d="M43.6 66c-1-11 13-11 12.8 0-1.4-4-3-6-6.4-6s-5 2-6.4 6Z" fill="#2a1c10" />
      {/* The boy, a slice of watermelon, the teapot. */}
      <circle cx="70" cy="68" r="4.4" fill="#e8b183" />
      <path d="M64 82c0-6 2-10 6-10s6 4 6 10Z" fill="#f08a24" />
      <path d="M72 76c3 0 7-1 8-5l-8 1Z" fill="#ef5a48" strokeWidth="1.6" />
      <circle cx="56" cy="86" r="3.6" fill="#e3b23c" />
      <path d="M59 85l3-2M53.5 83.5h5" strokeWidth="1.6" />
    </CardSvg>
  )
}
