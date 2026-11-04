import { CardSvg, type CardArtProps } from './CardSvg'

/** A fight at the bus garage: a cloud of dust, two fists, a spanner leaving the scene. */
export function ArtFight(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The garage's shutter behind. */}
      <rect x="10" y="8" width="80" height="60" rx="3" fill="#6c7a88" />
      <path d="M10 18h80M10 28h80M10 38h80M10 48h80M10 58h80" strokeWidth="1.5" />
      <path d="M6 8h88" strokeWidth="4" />
      {/* The dust. */}
      <g className="ca-fight-cloud">
        <path d="M18 66c-10-1-13-13-5-18-3-9 7-16 15-11 2-11 17-14 24-5 8-7 21-3 22 7 10-1 15 12 7 18 5 9-5 18-14 13-4 8-18 9-24 2-8 6-20 3-25-6Z" fill="#e8d3a6" />
        <path d="M26 52c2-5 7-5 9-2M58 36c3-3 8-2 10 2M60 68c3 2 7 2 10-1M24 66c2 1.6 4 1.6 6 .6" strokeWidth="1.8" stroke="#b9975e" />
      </g>
      {/* Fists. */}
      <g className="ca-fight-left">
        <path d="M2 62c8-4 14-6 22-8" strokeWidth="12" />
        <path d="M2 62c8-4 14-6 22-8" strokeWidth="7.4" stroke="#2450c4" />
        <path d="M24 44c5-3 15-3 19 1 3 3 3 11 0 14-5 4-15 4-19 0-3-4-3-11 0-15Z" fill="#e8b183" />
        <path d="M34 42v9M40 44v8M28 44v8" strokeWidth="1.6" />
        <path d="M26 54c5 1 10 1 15-1" strokeWidth="1.8" />
      </g>
      <g className="ca-fight-right">
        <path d="M98 44c-8 2-14 3-22 3" strokeWidth="12" />
        <path d="M98 44c-8 2-14 3-22 3" strokeWidth="7.4" stroke="#d8342c" />
        <path d="M76 36c-5-3-15-3-19 1-3 3-3 11 0 14 5 4 15 4 19 0 3-4 3-11 0-15Z" fill="#c98a5c" />
        <path d="M66 34v9M60 36v8M72 36v8" strokeWidth="1.6" />
        <path d="M74 46c-5 1-10 1-15-1" strokeWidth="1.8" />
      </g>
      {/* The dust swallowing both elbows. */}
      <path d="M2 74c-5-4-3-13 3-14 1-6 10-7 12-1 6-1 9 7 4 11 0 6-13 9-19 4Z" fill="#e8d3a6" />
      <path d="M98 54c5-4 3-13-3-14-1-6-10-7-12-1-6-1-9 7-4 11 0 6 13 9 19 4Z" fill="#e8d3a6" />
      {/* Stars. */}
      <path className="ca-fight-star" d="M50 10l2.4 5.4 5.6.6-4.2 4 1.2 5.8L50 23l-5 2.8 1.2-5.8-4.2-4 5.6-.6Z" fill="#ffd978" strokeWidth="1.6" />
      <path className="ca-fight-star ca-fight-star-b" d="M50 70l2 4.4 4.6.4-3.4 3.2 1 4.8-4.2-2.4-4.2 2.4 1-4.8-3.4-3.2 4.6-.4Z" fill="#ffd978" strokeWidth="1.6" />
      {/* The spanner. */}
      <g transform="rotate(30 84 84)">
        <path d="M80 72h7v18h-7Z" fill="#a9b0ba" />
        <path d="M76 66c0 5 3 7 7.5 7s7.5-2 7.5-7l-4 3-3.5-4-3.5 4Z" fill="#a9b0ba" />
      </g>
    </CardSvg>
  )
}
