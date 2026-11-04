import { CardSvg, type CardArtProps } from './CardSvg'

/** The national grid goes off. The only one who minds out loud is the moth. */
export function ArtBulb(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      <circle cx="50" cy="50" r="47" fill="#12235a" stroke="none" />
      <circle className="ca-bulb-glow" cx="40" cy="46" r="27" fill="#c9952f" stroke="none" opacity="0.5" />
      {/* The wire and the socket. */}
      <path d="M40 3v18" strokeWidth="3" />
      <rect x="33" y="20" width="14" height="10" rx="2" fill="#8a7a5c" />
      <path d="M33 25h14" strokeWidth="1.5" />
      {/* The bulb, dying. */}
      <path d="M34 30c0 6-9 10-9 21a15 15 0 0 0 30 0c0-11-9-15-9-21Z" fill="#6d6f7f" />
      <path className="ca-bulb-lit" d="M34 30c0 6-9 10-9 21a15 15 0 0 0 30 0c0-11-9-15-9-21Z" fill="#ffe9a8" />
      <path d="M36 34c-1 5-6 8-6.5 15" stroke="#fbf4df" strokeWidth="2" />
      <path d="M36 44l2.5 7 3-4 3 4 2.5-7" stroke="#8d6418" strokeWidth="1.8" />
      {/* The moth, head in hands. */}
      <g className="ca-bulb-moth">
        <g className="ca-bulb-wing">
          <path d="M72 60C62 50 56 54 58 62c1 6 8 10 14 6Z" fill="#c9b48b" />
          <path d="M78 60c10-10 16-6 14 2-1 6-8 10-14 6Z" fill="#c9b48b" />
          <circle cx="63" cy="60" r="2.2" fill="#8d6418" stroke="none" />
          <circle cx="87" cy="60" r="2.2" fill="#8d6418" stroke="none" />
        </g>
        <ellipse cx="75" cy="72" rx="6" ry="10" fill="#8a6c44" />
        <path d="M71 70h8M71 75h8" strokeWidth="1.4" />
        <circle cx="75" cy="58" r="7" fill="#efe0bd" />
        <path d="M71 53c-2-3-4-5-6-5M79 53c2-3 4-5 6-5" strokeWidth="1.8" />
        <path d="M71.5 57l2.5 1.2M78.5 57 76 58.2" strokeWidth="1.8" />
        <path d="M72.5 62.5c1.5-1.6 3.5-1.6 5 0" strokeWidth="1.8" />
        {/* Hands up to the head. */}
        <path d="M70 67c-3-1-4-4-3-8M80 67c3-1 4-4 3-8" strokeWidth="2.4" />
        <path className="ca-bulb-tear" d="M72 60c-1 1.5-1.5 3-.3 3.4s1.6-1.5.3-3.4Z" fill="#59c3e8" strokeWidth="0.8" />
      </g>
    </CardSvg>
  )
}
