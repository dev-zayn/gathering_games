import { CardSvg, type CardArtProps } from './CardSvg'

/** First place in the neighbourhood: the pot, the rolled leaves, the onions, the medal. */
export function ArtDolma(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The steam. */}
      <path className="ca-dolma-steam" d="M36 18c-3-3 3-5 0-9" stroke="#b9a27e" strokeWidth="2.4" />
      <path className="ca-dolma-steam ca-dolma-steam-b" d="M50 15c-3-3 3-5 0-9" stroke="#b9a27e" strokeWidth="2.4" />
      <path className="ca-dolma-steam ca-dolma-steam-c" d="M64 18c-3-3 3-5 0-9" stroke="#b9a27e" strokeWidth="2.4" />
      {/* The heap. */}
      <ellipse cx="34" cy="38" rx="11" ry="7" fill="#c9d78a" transform="rotate(-20 34 38)" />
      <path d="M26 35c5 0 10 3 13 8M31 32c4 1 8 4 10 7" strokeWidth="1.4" />
      <ellipse cx="66" cy="38" rx="11" ry="7" fill="#c9d78a" transform="rotate(20 66 38)" />
      <path d="M60 42c3-4 8-7 13-8M58 39c2-3 6-6 10-7" strokeWidth="1.4" />
      <circle cx="50" cy="31" r="10" fill="#d8342c" />
      <path d="M46 24c2-2 6-2 8 0" stroke="#ff8a78" strokeWidth="2" />
      <path d="M22 50c-1-6 3-10 8-10 7 0 14 2 18 6l-2 6Z" fill="#6f9a3f" />
      <path d="M26 42c2 3 3 6 2 10M34 41c2 3 3 6 2 10M42 43c2 3 2 6 1 9" strokeWidth="1.5" />
      <path d="M78 50c1-6-3-10-8-10-7 0-14 2-18 6l2 6Z" fill="#7fae4b" />
      <path d="M74 42c-2 3-3 6-2 10M66 41c-2 3-3 6-2 10M58 43c-2 3-2 6-1 9" strokeWidth="1.5" />
      <circle cx="50" cy="44" r="7.4" fill="#e6d2a0" />
      <path d="M45 44a5 5 0 0 1 10 0M47 45a3 3 0 0 1 6 0" strokeWidth="1.4" />
      {/* The pot. */}
      <path d="M12 56c-5 0-8 3-8 6s3 6 8 6ZM88 56c5 0 8 3 8 6s-3 6-8 6Z" fill="#6c7a88" />
      <path d="M12 52h76v28c0 7-6 13-13 13H25c-7 0-13-6-13-13Z" fill="#a9b0ba" />
      <path d="M68 52h20v28c0 7-6 13-13 13h-9c6-2 9-6 9-13V52Z" fill="#7f8894" stroke="none" />
      <path d="M12 52h76v28c0 7-6 13-13 13H25c-7 0-13-6-13-13Z" />
      <path d="M8 50h84v5H8Z" fill="#c9ced6" />
      <path d="M18 60v18" stroke="#e8edf2" strokeWidth="3" />
      {/* The medal. */}
      <g className="ca-dolma-medal">
        <path d="M40 55 46 70h8l6-15" fill="#c2281d" />
        <path d="M50 55v15" stroke="#ffd978" strokeWidth="2" />
        <circle cx="50" cy="77" r="11" fill="#e3b23c" />
        <circle cx="50" cy="77" r="7" fill="#ffd978" strokeWidth="1.5" />
        <path d="M50 72.5l1.5 3 3.4.4-2.5 2.3.7 3.4-3.1-1.7-3.1 1.7.7-3.4-2.5-2.3 3.4-.4Z" fill="#b0821f" strokeWidth="0.8" />
      </g>
    </CardSvg>
  )
}
