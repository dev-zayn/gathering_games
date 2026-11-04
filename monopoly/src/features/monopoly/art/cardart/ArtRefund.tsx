import { CardSvg, type CardArtProps } from './CardSvg'

/** The tax comes home: an envelope, and money on a boomerang's path back into it. */
export function ArtRefund(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The boomerang arrow. */}
      <g className="ca-refund-arrow">
        <path d="M18 54C8 28 28 6 54 8c20 1.6 34 18 28 38" strokeWidth="14" />
        <path d="M18 54C8 28 28 6 54 8c20 1.6 34 18 28 38" stroke="#2bb3b1" strokeWidth="9.4" />
        <path d="M22 50C14 30 30 12 52 12" stroke="#7fe0dc" strokeWidth="2" />
        <path d="M70 42l13 14 11-15Z" fill="#2bb3b1" />
      </g>
      {/* The note on its way in. */}
      <g className="ca-refund-note">
        <rect x="36" y="34" width="34" height="24" rx="2.4" fill="#8fd6a0" />
        <circle cx="53" cy="46" r="6.4" fill="#d8f3dd" />
        <path d="M40 38h4M62 54h4" strokeWidth="1.6" />
      </g>
      {/* The envelope. */}
      <path d="M12 56h76v36H12Z" fill="#e9d7a8" />
      <path d="M12 92 42 72c5-3 11-3 16 0l30 20Z" fill="#f6e8c3" />
      <path d="M12 56l32 22c4 2 8 2 12 0l32-22" fill="#d9c58f" />
      {/* The tax office's small ring on it. */}
      <circle cx="74" cy="82" r="5.4" stroke="#c2281d" strokeWidth="1.8" />
      <path d="M22 84h14" stroke="#b9a27e" strokeWidth="2" />
    </CardSvg>
  )
}
