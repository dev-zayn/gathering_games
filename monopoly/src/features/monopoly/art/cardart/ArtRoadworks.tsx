import { CardSvg, type CardArtProps } from './CardSvg'

/** The municipality is paving, at last, and you are paying by the house. */
export function ArtRoadworks(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The old road and the fresh, hot strip. */}
      <path d="M3 82h94v12H3Z" fill="#a9977a" />
      <path d="M3 80c20-2 52-2 72 0l22 0v9H3Z" fill="#23222c" />
      <path className="ca-roadworks-steam" d="M58 74c-2-2 2-4 0-7" stroke="#8796a6" strokeWidth="2" />
      <path className="ca-roadworks-steam ca-roadworks-steam-b" d="M70 74c-2-2 2-4 0-7" stroke="#8796a6" strokeWidth="2" />
      <path className="ca-roadworks-steam ca-roadworks-steam-c" d="M84 74c-2-2 2-4 0-7" stroke="#8796a6" strokeWidth="2" />
      {/* The roller. */}
      <g className="ca-roadworks-roller">
        {/* The driver and his roof. */}
        <path d="M24 22h28M28 22v24M48 22v24" strokeWidth="3" />
        <circle cx="38" cy="36" r="6" fill="#e8b183" />
        <path d="M32 33c1-7 11-7 12 0Z" fill="#f4c92f" />
        <path d="M35 39.5c2 1 4 1 6 0" strokeWidth="1.8" />
        <path d="M18 22h40" strokeWidth="5" />
        <path d="M18 22h40" stroke="#e3b23c" strokeWidth="2" />
        <path d="M22 46h34l6 14v8H18V52Z" fill="#f4c92f" />
        <path d="M18 60h44v8H18Z" fill="#d9a71c" stroke="none" />
        <path d="M22 46h34l6 14v8H18V52Z" />
        <path d="M60 58h-6M60 62h-6" strokeWidth="2" />
        <path d="M18 62 8 62" strokeWidth="4" />
      </g>
      {/* The drums turning. */}
      <g className="ca-roadworks-drum">
        <circle cx="16" cy="68" r="13" fill="#6c7a88" />
        <path d="M6 68h20M16 58v20M9 61l14 14M23 61 9 75" stroke="#3a3a48" strokeWidth="1.6" />
        <circle cx="16" cy="68" r="3.4" fill="#e3b23c" strokeWidth="1.5" />
      </g>
      <g className="ca-roadworks-drum">
        <circle cx="54" cy="70" r="10.4" fill="#6c7a88" />
        <path d="M46 70h16M54 62v16M48 64l12 12M60 64 48 76" stroke="#3a3a48" strokeWidth="1.6" />
        <circle cx="54" cy="70" r="2.8" fill="#e3b23c" strokeWidth="1.5" />
      </g>
      {/* The cone. */}
      <path d="M78 34c1-2 5-2 6 0l9 44H69Z" fill="#f08a24" />
      <path d="M75 48h13l2 9H73Z" fill="#fbf4df" />
      <path d="M78 34c1-2 5-2 6 0l9 44H69Z" />
      <path d="M64 78h34" strokeWidth="4" />
    </CardSvg>
  )
}
