import { CardSvg, type CardArtProps } from './CardSvg'

/** Your aunt, God rest her, in her good frame on her old trunk, keeping one eye on you. */
export function ArtInherit(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The trunk. */}
      <path d="M8 56h84v32c0 2-2 4-4 4H12c-2 0-4-2-4-4Z" fill="#8a5a34" />
      <path d="M8 56c0-13 10-20 22-20h40c12 0 22 7 22 20Z" fill="#a8703f" />
      <path d="M8 56h84" strokeWidth="2.8" />
      <path d="M22 37v55M78 37v55" stroke="#2a1c10" strokeWidth="8" />
      <path d="M22 37v55M78 37v55" stroke="#e3b23c" strokeWidth="4" />
      <path d="M13 68h74M13 80h74" stroke="#6b4a2a" strokeWidth="1.6" />
      <rect x="42" y="50" width="16" height="16" rx="2" fill="#e3b23c" />
      <path d="M50 55v5" strokeWidth="2.8" />
      {/* The photograph propped on the lid. */}
      <ellipse cx="50" cy="26" rx="21" ry="24" fill="#e3b23c" />
      <ellipse cx="50" cy="26" rx="16" ry="19" fill="#e6d9bb" />
      <path d="M36 42c0-13 4-22 14-22s14 9 14 22c-4 2.4-9 3.4-14 3.4S40 44.4 36 42Z" fill="#23222c" />
      <ellipse cx="50" cy="28" rx="7.4" ry="9" fill="#d9a070" />
      {/* Her glasses, and the eye she keeps on you. */}
      <circle cx="46.5" cy="27" r="3.2" fill="#fff" strokeWidth="1.2" />
      <circle cx="53.5" cy="27" r="3.2" fill="#fff" strokeWidth="1.2" />
      <g className="ca-inherit-eyes">
        <circle cx="47.5" cy="27" r="1.3" fill="#2a1c10" stroke="none" />
        <circle cx="54.5" cy="27" r="1.3" fill="#2a1c10" stroke="none" />
      </g>
      <path d="M47 33c2 1 4 1 6 0" strokeWidth="1.3" />
      {/* The black ribbon on the frame. */}
      <path d="M62 8l10 12-5 3-10-12Z" fill="#23222c" strokeWidth="1.6" />
      {/* The key, on its string. */}
      <g className="ca-inherit-key">
        <circle cx="86" cy="40" r="5.4" fill="#ffd978" />
        <circle cx="86" cy="40" r="2" fill="#fff" strokeWidth="1.2" />
        <path d="M84 45 82 62h4v-3l3 .6M84 50h3" strokeWidth="2.6" />
        <path d="M84 45 82 62" stroke="#ffd978" strokeWidth="1.2" />
      </g>
      <path className="ca-inherit-glint" d="M14 22c.8 3.6 1.4 4.2 5 5-3.6.8-4.2 1.4-5 5-.8-3.6-1.4-4.2-5-5 3.6-.8 4.2-1.4 5-5Z" fill="#fff4b8" strokeWidth="1.4" />
    </CardSvg>
  )
}
