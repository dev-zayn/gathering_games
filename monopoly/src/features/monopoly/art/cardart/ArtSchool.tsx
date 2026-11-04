import { CardSvg, type CardArtProps } from './CardSvg'

/** A private school's satchel, a kindergarten after it, and what it brought home today. */
export function ArtSchool(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The handle and the straps. */}
      <path d="M38 22c0-16 24-16 24 0" strokeWidth="6" />
      <path d="M38 22c0-16 24-16 24 0" stroke="#8a2a78" strokeWidth="2.4" />
      <path d="M14 56c-4-8-3-18 4-24M86 56c4-8 3-18-4-24" strokeWidth="5.4" />
      <path d="M14 56c-4-8-3-18 4-24M86 56c4-8 3-18-4-24" stroke="#c65bb0" strokeWidth="2" />
      {/* The bag. */}
      <path d="M16 34c0-8 7-14 15-14h38c8 0 15 6 15 14v50c0 5-4 9-9 9H25c-5 0-9-4-9-9Z" fill="#e0559a" />
      <path d="M66 20h3c8 0 15 6 15 14v50c0 5-4 9-9 9h-6c6-1 10-4 10-10V34c0-7-5-12-13-14Z" fill="#b53e7d" stroke="none" />
      <path d="M16 34c0-8 7-14 15-14h38c8 0 15 6 15 14v50c0 5-4 9-9 9H25c-5 0-9-4-9-9Z" />
      <path d="M16 40c20 7 48 7 68 0" strokeWidth="2.4" />
      <rect x="44" y="39" width="12" height="9" rx="2" fill="#ffd978" />
      {/* The pencil in the side. */}
      <path d="M26 30V10l3-5 3 5v20Z" fill="#f4c92f" />
      <path d="M26 10h6" strokeWidth="1.6" />
      {/* The front pocket. */}
      <rect x="26" y="60" width="48" height="26" rx="5" fill="#f08abf" />
      {/* The bill sticking out of it, flapping. */}
      <g className="ca-school-bill">
        <path d="M34 62 37 24h34l-3 42Z" fill="#fbf4df" />
        <path d="M43 32h20" stroke="#c2281d" strokeWidth="3" />
        <path d="M42 40h22M41 47h22M41 54h15" stroke="#6b5536" strokeWidth="1.8" />
      </g>
      <path d="M26 60h48v6c-16 3-32 3-48 0Z" fill="#f08abf" />
      <path d="M26 66c16 3 32 3 48 0" strokeWidth="2" />
      <path d="M50 66v5" stroke="#2a1c10" strokeWidth="2.4" />
      <circle cx="50" cy="73" r="2" fill="#ffd978" strokeWidth="1.3" />
    </CardSvg>
  )
}
