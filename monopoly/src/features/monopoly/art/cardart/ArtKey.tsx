import { CardSvg, type CardArtProps } from './CardSvg'

/** «واسطة»: a key whose bow is an officer who owes your uncle a favour, and winks. */
export function ArtKey(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      <g className="ca-key-swing">
        {/* The shaft and the teeth. */}
        <path d="M44 56h12v32H44Z" fill="#e3b23c" />
        <path d="M56 70h11v6H56Zm0 10h8v7h-8Z" fill="#e3b23c" />
        <path d="M51 58v28" stroke="#b0821f" strokeWidth="2" />
        <path d="M44 88c0 5 12 5 12 0Z" fill="#b0821f" />
        {/* The face on the bow. */}
        <circle cx="50" cy="38" r="24" fill="#e3b23c" />
        <circle cx="50" cy="38" r="18" fill="#ffd978" strokeWidth="1.6" />
        {/* The cap. */}
        <path d="M27 26c4-14 41-16 46 0-10-4-34-4-46 0Z" fill="#1b3278" />
        <path d="M31 28c10-4 28-4 38 0l-1 5c-10-3-26-3-36 0Z" fill="#12235a" />
        <path d="M31 33c10-3 28-3 37 0" stroke="#e3b23c" strokeWidth="2" />
        <circle cx="50" cy="20" r="4" fill="#e3b23c" />
        {/* The open eye, the wink. */}
        <circle cx="42" cy="39" r="2.6" fill="#2a1c10" stroke="none" />
        <g className="ca-key-eye">
          <circle cx="58" cy="39" r="2.6" fill="#2a1c10" stroke="none" />
        </g>
        <path className="ca-key-wink" d="M54 40c2-2.4 6-2.4 8 0" strokeWidth="2.2" />
        {/* The moustache. */}
        <path d="M50 45c-4-1-10-1-13 4 5 2 10 1 13-2 3 3 8 4 13 2-3-5-9-5-13-4Z" fill="#2a1c10" />
      </g>
      {/* The tag on its string. */}
      <g className="ca-key-tag">
        <path d="M60 58c6 2 8 6 9 10" strokeWidth="1.6" />
        <g transform="rotate(8 78 80)">
          <path d="M63 72h26a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H63l-6-9Z" fill="#fbf4df" />
          <text x="75" y="85" textAnchor="middle" direction="rtl" className="font-deed" fontWeight="700" fontSize="11" fill="#c2281d" stroke="none">
            واسطة
          </text>
        </g>
      </g>
    </CardSvg>
  )
}
