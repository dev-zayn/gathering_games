import { CardSvg, type CardArtProps } from './CardSvg'

/** Your phone, on the table you just left, ringing to nobody beside a tea going cold. */
export function ArtPhone(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The table. */}
      <path d="M4 72h92v8H4Z" fill="#c98a4b" />
      <path d="M12 80h76v14H12Z" fill="#8a5a34" />
      <path d="M12 86h76" strokeWidth="1.5" />
      {/* The tea. */}
      <path d="M72 58c0 8 2 12 4 14h6c2-2 4-6 4-14Z" fill="#e58a3d" />
      <path d="M72 58c3-2 11-2 14 0" />
      <path d="M71 72h16" strokeWidth="2.8" />
      <path className="ca-phone-steam" d="M79 52c-2-2 2-3 0-6" strokeWidth="1.8" stroke="#b9a27e" />
      {/* The rings. */}
      <g className="ca-phone-ring" stroke="#2bb3b1" strokeWidth="3">
        <path d="M20 26c-4 5-4 13 0 18M67 26c4 5 4 13 0 18" />
      </g>
      <g className="ca-phone-ring ca-phone-ring-b" stroke="#2bb3b1" strokeWidth="3">
        <path d="M13 20c-7 9-7 21 0 30M74 20c7 9 7 21 0 30" />
      </g>
      {/* The phone leaning on the cup, shivering. */}
      <g className="ca-phone-buzz">
        <g transform="rotate(-6 44 72)">
          <rect x="26" y="10" width="36" height="62" rx="6" fill="#2a2a38" />
          <rect x="30" y="16" width="28" height="48" rx="2" fill="#cdeef2" />
          <circle cx="44" cy="30" r="8" fill="#e8b183" />
          <path d="M36 28c0-12 16-12 16 0-3-4-13-4-16 0Z" fill="#2a1c10" />
          <path d="M41 33c2 1 4 1 6 0" strokeWidth="1.5" />
          <circle cx="36" cy="54" r="4.6" fill="#d8342c" strokeWidth="1.6" />
          <circle cx="52" cy="54" r="4.6" fill="#1f9d55" strokeWidth="1.6" />
          <path d="M42 68h4" stroke="#8796c6" strokeWidth="1.8" />
        </g>
      </g>
    </CardSvg>
  )
}
