import { CardSvg, type CardArtProps } from './CardSvg'

/** Two neighbours and a garden wall, one paper lighter between them. */
export function ArtNeighbour(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      <circle cx="50" cy="44" r="40" fill="#cdeef2" stroke="none" />
      {/* A palm over the wall. */}
      <path d="M50 58c-1-14 0-26 2-38" stroke="#8a5a34" strokeWidth="3.4" />
      <path d="M52 20c-6-4-12-3-15 1M52 20c-5 0-9 4-9 9M52 20c1-5-1-9-4-11M52 20c4-4 10-4 14 0M52 20c5 0 9 4 9 9" stroke="#1f9d55" strokeWidth="3" />
      {/* The man on the left, in his headcloth. */}
      <path d="M6 66c0-14 7-22 15-22s15 8 15 22Z" fill="#fbf4df" />
      <circle cx="21" cy="30" r="11.4" fill="#e8b183" />
      <path d="M9 33c-1-13 6-17 12-17s13 4 12 17c-3-5-7-7-12-7s-9 2-12 7Z" fill="#fff" />
      <path d="M11 22c6-3 14-3 20 0" stroke="#d8342c" strokeWidth="2.4" />
      <path d="M17 31h.1M26 31h.1" strokeWidth="3" />
      <path d="M21 36c-3-1-6 0-7 2 3 1 5 .6 7-.8 2 1.4 4 1.8 7 .8-1-2-4-3-7-2Z" fill="#2a1c10" />
      {/* The man on the right, in his glasses and sidara. */}
      <path d="M64 66c0-14 7-22 15-22s15 8 15 22Z" fill="#3b5a8a" />
      <circle cx="79" cy="30" r="11.4" fill="#c98a5c" />
      <path d="M67 26c-1-8 5-13 12-13s13 5 12 13c-3-3-7-5-12-5s-9 2-12 5Z" fill="#23222c" />
      <circle cx="74.5" cy="31" r="3.4" fill="#fff" strokeWidth="1.5" />
      <circle cx="84" cy="31" r="3.4" fill="#fff" strokeWidth="1.5" />
      <path d="M74.5 31h.1M84 31h.1M78 31h2.5" strokeWidth="2" />
      <path d="M79 36c-3-1-6 0-7 2 3 1 5 .6 7-.8 2 1.4 4 1.8 7 .8-1-2-4-3-7-2Z" fill="#2a1c10" />
      {/* The handshake. */}
      <g className="ca-neighbour-shake">
        <path d="M30 56c6 0 12 0 16-2" strokeWidth="10" />
        <path d="M30 56c6 0 12 0 16-2" stroke="#fbf4df" strokeWidth="6" />
        <path d="M70 56c-6 0-10 0-14-2" strokeWidth="10" />
        <path d="M70 56c-6 0-10 0-14-2" stroke="#3b5a8a" strokeWidth="6" />
        <path d="M43 50c5-3 10-3 15 0 2 2 2 6 0 8-5 2-10 2-15 0-2-2-2-6 0-8Z" fill="#d9a070" />
        <path d="M47 49v9M51 48.5v10M55 49v9" strokeWidth="1.4" />
      </g>
      {/* The wall. */}
      <rect x="4" y="62" width="92" height="32" rx="3" fill="#c8553d" />
      <rect x="2" y="59" width="96" height="6" rx="2" fill="#e0cfa2" />
      <g stroke="#7d3423" strokeWidth="1.5">
        <path d="M4 72h92M4 83h92" />
        <path d="M20 65v7M42 65v7M64 65v7M86 65v7M10 72v11M32 72v11M54 72v11M76 72v11M20 83v11M42 83v11M64 83v11M86 83v11" />
      </g>
      <rect x="4" y="62" width="92" height="32" rx="3" />
    </CardSvg>
  )
}
