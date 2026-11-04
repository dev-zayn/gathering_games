import { CardSvg, type CardArtProps } from './CardSvg'

/** The traffic camera gets another one. */
export function ArtSpeed(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The road. */}
      <path d="M3 80c8-3 86-3 94 0v8c0 3-2 5-5 5H8c-3 0-5-2-5-5Z" fill="#54535c" />
      <path d="M12 86h12M34 86h12M56 86h12M78 86h10" stroke="#ffe39a" strokeWidth="2" />
      {/* The flash. */}
      <g className="ca-speed-flash">
        <path d="M66 28 18 62 56 74 82 30Z" fill="#ffe39a" stroke="none" opacity="0.6" />
        <path d="M66 12l3 8 8-3-3 8 8 3-8 3 3 8-8-3-3 8-3-8-8 3 3-8-8-3 8-3-3-8 8 3Z" fill="#fff4b8" />
      </g>
      {/* The pole, the box. */}
      <path d="M84 92V36" strokeWidth="6" />
      <path d="M84 92V36" stroke="#a9b0ba" strokeWidth="2.4" />
      <path d="M70 18h22a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H70Z" fill="#e3b23c" />
      <path d="M70 21H62v15h8Z" fill="#3a3a48" />
      <circle cx="66" cy="28.5" r="3.4" fill="#59c3e8" strokeWidth="1.6" />
      <path d="M76 25h13M76 32h13" strokeWidth="1.6" />
      {/* The little car, leaning into it. */}
      <g className="ca-speed-car">
        <path d="M4 56H0M6 64H1M5 72H1" strokeWidth="2.4" stroke="#8a7a5c" />
        <path d="M10 76V65c0-2 2-3 3-3l6-1 6-8c1-1 2-2 4-2h13c2 0 3 1 4 2l5 8 4 1c2 0 4 2 4 4v10Z" fill="#e4322b" />
        <path d="M24 61l5-6h6v6Zm14-6h5l4 6h-9Z" fill="#cdeef2" />
        <circle cx="33" cy="56.5" r="3" fill="#e8b183" strokeWidth="1.5" />
        <path d="M31 53l1.5 1M35.5 53 34 54" strokeWidth="1" />
        <path d="M10 70h48" stroke="#a81d15" strokeWidth="2" />
        <circle cx="22" cy="77" r="6.4" fill="#2a2a38" />
        <circle cx="22" cy="77" r="2.2" fill="#efe0bd" strokeWidth="1.2" />
        <circle cx="48" cy="77" r="6.4" fill="#2a2a38" />
        <circle cx="48" cy="77" r="2.2" fill="#efe0bd" strokeWidth="1.2" />
      </g>
    </CardSvg>
  )
}
