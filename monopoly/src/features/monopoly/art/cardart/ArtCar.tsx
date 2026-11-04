import { CardSvg, type CardArtProps } from './CardSvg'

/** Sold! An old saloon in one coat of bright new paint, its dent still fooling nobody who looks. */
export function ArtCar(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The kerb. */}
      <path d="M3 80h94" strokeWidth="3" />
      {/* The body: boxy, proud, red. */}
      <path d="M8 74V58c0-3 2-5 5-5l13-2 9-13c1-2 3-3 5-3h24c2 0 4 1 5 3l7 13 9 2c3 .5 6 3 6 6v15Z" fill="#e4322b" />
      <path d="M8 66h84v8H8Z" fill="#b5241c" stroke="none" />
      <path d="M8 74V58c0-3 2-5 5-5l13-2 9-13c1-2 3-3 5-3h24c2 0 4 1 5 3l7 13 9 2c3 .5 6 3 6 6v15Z" />
      <path d="M32 51l8-12h11v12Zm24-12h9l7 12H56Z" fill="#cdeef2" />
      <path d="M36 44 42 40" stroke="#fff" strokeWidth="2" />
      {/* The shine the seller paid for. */}
      <path d="M14 58h20" stroke="#ff8a78" strokeWidth="2.6" />
      {/* The dent, and its filler showing at the edge. */}
      <path d="M56 56c5-2 12-1 15 3s2 8-2 9-10 1-13-3-3-7 0-9Z" fill="#ad1f18" />
      <path d="M59 59c3 1 6 3 7 6M66 58l-3 4" strokeWidth="1.6" />
      <path d="M70 69c2 0 4 0 5 1" stroke="#e0cfa2" strokeWidth="2.2" />
      {/* Old bumpers, one wired on. */}
      <path d="M4 70h9M87 72h9" strokeWidth="4" stroke="#a9b0ba" />
      <path d="M90 67v8" strokeWidth="1.5" />
      <circle cx="10" cy="60" r="2.8" fill="#ffe39a" strokeWidth="1.5" />
      <circle cx="28" cy="75" r="8.4" fill="#2a2a38" />
      <circle cx="28" cy="75" r="3.4" fill="#efe0bd" strokeWidth="1.5" />
      <circle cx="72" cy="75" r="8.4" fill="#2a2a38" />
      <circle cx="72" cy="75" r="3.4" fill="#c9b48b" strokeWidth="1.5" />
      {/* Still wet. */}
      <path className="ca-car-drip" d="M42 74c-1.6 2.4-2 4-.8 5s2.4-1 .8-5Z" fill="#e4322b" strokeWidth="1.2" />
      {/* The brush on its can. */}
      <path d="M78 94V84h16v10Z" fill="#a9b0ba" />
      <path d="M78 84h16v3H78Z" fill="#e4322b" />
      <path d="M84 84 92 66" strokeWidth="4.6" />
      <path d="M84 84 92 66" stroke="#c98a4b" strokeWidth="2" />
      {/* The sparkles of a very recent coat. */}
      <path className="ca-car-glint" d="M22 18c1 5 2 6 7 7-5 1-6 2-7 7-1-5-2-6-7-7 5-1 6-2 7-7Z" fill="#ffe39a" strokeWidth="1.5" />
      <path className="ca-car-glint ca-car-glint-b" d="M84 28c.8 3.6 1.4 4.2 5 5-3.6.8-4.2 1.4-5 5-.8-3.6-1.4-4.2-5-5 3.6-.8 4.2-1.4 5-5Z" fill="#ffe39a" strokeWidth="1.5" />
    </CardSvg>
  )
}
