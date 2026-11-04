import { CardSvg, type CardArtProps } from './CardSvg'

/** Baghdad Tower at dusk, and somebody has laid dinner on its roof. */
export function ArtTower(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      <g stroke="none">
        <circle cx="50" cy="50" r="47" fill="#2f2a6b" />
        <path d="M5.1 36a47 47 0 0 0 89.8 0Z" fill="#7d3a73" />
        <path d="M3 52a47 47 0 0 0 94 0Z" fill="#d85f3f" />
        <path d="M8 71a47 47 0 0 0 84 0Z" fill="#f7a93e" />
        <circle cx="76" cy="66" r="9" fill="#ffe39a" />
        <path d="M13.8 80a47 47 0 0 0 72.4 0ZM18 80v-6h7v-4h6v6h5v4ZM62 80v-5h5v-4h7v5h5v4Z" fill="#3a2352" />
        <circle className="ca-tower-star" cx="20" cy="30" r="1.5" fill="#ffe39a" />
        <circle className="ca-tower-star ca-tower-star-b" cx="80" cy="24" r="1.5" fill="#ffe39a" />
        <circle className="ca-tower-star ca-tower-star-c" cx="72" cy="12" r="1.2" fill="#ffe39a" />
      </g>
      {/* The shaft and the restaurant's drum. */}
      <path d="M44 96 46.5 44h7L56 96Z" fill="#efe0bd" />
      <path d="M50 96V44h3.5L56 96Z" fill="#c4ab84" stroke="none" />
      <path d="M44 96 46.5 44h7L56 96Z" />
      <path d="M38 42 45 49h10l7-7Z" fill="#a8452f" />
      <rect x="30" y="33" width="40" height="10" rx="4.5" fill="#c8553d" />
      <path d="M35 38h3M42 38h3M49 38h3M56 38h3M63 38h2" stroke="#ffe39a" strokeWidth="3" />
      {/* Two diners, a white cloth, a masgouf on a tray. */}
      <circle cx="30" cy="20" r="4.4" fill="#e8b183" />
      <path d="M25 33v-4a5 5 0 0 1 10 0v4Z" fill="#2bb3b1" />
      <circle cx="70" cy="20" r="4.4" fill="#e8b183" />
      <path d="M65 33v-4a5 5 0 0 1 10 0v4Z" fill="#e3b23c" />
      <path d="M38 25h24l1.5 8h-27Z" fill="#fbf4df" />
      <path d="M38 25h24" strokeWidth="2.4" />
      <path d="M40 29h20" stroke="#c2281d" strokeWidth="1.4" />
      <ellipse cx="50" cy="22.5" rx="10" ry="2.8" fill="#e3b23c" />
      <path d="M43 21.5c3-3.5 9-3.5 12 0l3-2v4l-3-2c-3 3-9 3-12 0Z" fill="#d98b3a" strokeWidth="1.5" />
      {/* The smell of it. */}
      <path className="ca-tower-steam" d="M46 15c-2-2 2-3 0-6" strokeWidth="1.8" stroke="#fff4d9" />
      <path className="ca-tower-steam ca-tower-steam-b" d="M54 15c-2-2 2-3 0-6" strokeWidth="1.8" stroke="#fff4d9" />
    </CardSvg>
  )
}
