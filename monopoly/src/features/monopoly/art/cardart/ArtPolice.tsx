import { CardSvg, type CardArtProps } from './CardSvg'

/** The checkpoint: a striped pole, one palm, no conversation. */
export function ArtPolice(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The officer. */}
      <path d="M22 74c0-14 8-22 20-22s20 8 20 22Z" fill="#3b5a8a" />
      <path d="M36 52 42 62l6-10Z" fill="#fbf4df" />
      <path d="M42 62v12" strokeWidth="1.8" />
      <circle cx="42" cy="36" r="14" fill="#e8b183" />
      <path d="M36 36h4M45 36h4" strokeWidth="2.4" />
      <path d="M36 33l4 1.2M49 33l-4 1.2" strokeWidth="1.8" />
      <path d="M42 41c-4-1-9 0-11 4 4 2 9 1 11-1.6 2 2.6 7 3.6 11 1.6-2-4-7-5-11-4Z" fill="#2a1c10" />
      {/* The cap. */}
      <path d="M25 24c2-13 32-15 35 0-10-3-25-3-35 0Z" fill="#1b3278" />
      <path d="M27 26c8-3 22-3 30 0l1 4c-9-3-23-3-32 0Z" fill="#12235a" />
      <circle cx="42" cy="17" r="3" fill="#e3b23c" strokeWidth="1.5" />
      {/* The palm. */}
      <g className="ca-police-palm">
        <path d="M60 62c6-3 10-8 13-16" strokeWidth="9" />
        <path d="M60 62c6-3 10-8 13-16" strokeWidth="5.4" stroke="#3b5a8a" />
        <path d="M66 44V28a3 3 0 0 1 6 0v-5a3 3 0 0 1 6 0v3a3 3 0 0 1 6 0v3a3 3 0 0 1 5.5 1V43c0 6-3 10-10 10h-3c-4 0-6-2-8-5l-6-7c-2-3 2-5 4-3Z" fill="#f0bd92" />
        <path d="M72 26v12M78 25v13M84 28v10" strokeWidth="1.5" />
      </g>
      {/* The barrier. */}
      <rect x="8" y="66" width="88" height="10" rx="3" fill="#fbf4df" />
      <path d="M14 66h10l-6 10H8.5ZM34 66h10l-6 10H28ZM54 66h10l-6 10H48ZM74 66h10l-6 10H68Z" fill="#d8342c" stroke="none" />
      <rect x="8" y="66" width="88" height="10" rx="3" />
      {/* The post, its lamp. */}
      <path d="M10 94h20l-3-20h-14Z" fill="#6b5536" />
      <path d="M4 94h32" strokeWidth="3" />
      <rect x="8" y="53" width="10" height="11" rx="3" fill="#2a2a38" />
      <circle className="ca-police-lamp" cx="13" cy="58.5" r="3.4" fill="#ff6a58" stroke="none" />
    </CardSvg>
  )
}
