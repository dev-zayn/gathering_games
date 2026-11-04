import { CardSvg, type CardArtProps } from './CardSvg'

/** The consultation fee, the tests, and a prescription that needs its own trolley. */
export function ArtDoctor(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The prescription, running off down the page. */}
      <g className="ca-doctor-roll">
        <path d="M30 4h44c3 0 4 2 4 4v66c0 10-8 18-18 18H18c-6 0-8-8-2-10 8-2 14-2 14-12Z" fill="#fbf4df" />
        <path d="M30 70c0 10-6 10-14 12-6 2-4 10 2 10 8 0 14-5 18-12" fill="#e0cfa2" />
        <path d="M36 12h34" stroke="#2bb3b1" strokeWidth="3" />
        <g stroke="#6b5536" strokeWidth="1.8">
          <path d="M37 21c3-3 5 3 8 0s5 3 8 0 5 3 8 0 5 3 8 0" />
          <path d="M37 30c3-3 5 3 8 0s5 3 8 0 5 3 8 0" />
          <path d="M37 39c3-3 5 3 8 0s5 3 8 0 5 3 8 0 5 3 8 0" />
          <path d="M37 48c3-3 5 3 8 0s5 3 8 0" />
          <path d="M37 57c3-3 5 3 8 0s5 3 8 0 5 3 8 0 5 3 8 0" />
          <path d="M37 66c3-3 5 3 8 0s5 3 8 0 5 3 8 0" />
          <path d="M42 76c3-3 5 3 8 0s5 3 8 0 5 3 8 0" />
        </g>
      </g>
      {/* The stethoscope thrown over it. */}
      <path d="M12 12c-4 8-4 22 8 28 3 1 5 1 8 0 12-6 12-20 8-28" strokeWidth="6" />
      <path d="M12 12c-4 8-4 22 8 28 3 1 5 1 8 0 12-6 12-20 8-28" stroke="#c2281d" strokeWidth="3" />
      <circle cx="12" cy="10" r="3.4" fill="#a9b0ba" strokeWidth="1.8" />
      <circle cx="36" cy="10" r="3.4" fill="#a9b0ba" strokeWidth="1.8" />
      <g className="ca-doctor-swing">
        <path d="M24 40c0 8 0 16 3 22" strokeWidth="6" />
        <path d="M24 40c0 8 0 16 3 22" stroke="#c2281d" strokeWidth="3" />
        <circle cx="28" cy="68" r="9.4" fill="#a9b0ba" />
        <circle cx="28" cy="68" r="5" fill="#e8edf2" strokeWidth="1.8" />
      </g>
      {/* Pills, for the look of it. */}
      <g className="ca-doctor-pill">
        <g transform="rotate(-30 84 86)">
          <rect x="74" y="81" width="20" height="10" rx="5" fill="#fbf4df" />
          <path d="M84 81h5a5 5 0 0 1 0 10h-5Z" fill="#e0559a" />
          <rect x="74" y="81" width="20" height="10" rx="5" />
        </g>
      </g>
    </CardSvg>
  )
}
