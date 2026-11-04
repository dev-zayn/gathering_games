import { CardSvg, type CardArtProps } from './CardSvg'

/** The school trip: a yellow bus full of heads under the blue gate. */
export function ArtIshtar(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The gate. */}
      <path d="M8 86V16h5v4h4.5v-4h5v4h4.5v-4h5v70ZM68 86V16h5v4h4.5v-4h5v4h4.5v-4h5v70Z" fill="#1f4aa8" />
      <path d="M32 86V30h5v4h4v-4h5v4h4v-4h4v4h4v-4h5v4h5v52Z" fill="#2a5bc8" />
      <path d="M36 86V58a14 14 0 0 1 28 0v28Z" fill="#0c1a45" />
      <path d="M36 58a14 14 0 0 1 28 0" stroke="#ffd978" strokeWidth="2.6" />
      <g stroke="#8db1f2" strokeWidth="1" opacity="0.65">
        <path d="M10 32h20M10 42h20M10 52h20M70 32h20M70 42h20M70 52h20M34 40h32" />
        <path d="M16 32v10M24 42v10M78 32v10M84 42v10M44 34v6M56 34v6" />
      </g>
      <path d="M8 26h24M68 26h24" stroke="#2bb3b1" strokeWidth="3" />
      {/* Two gold beasts of the glaze. */}
      <path d="M14 39c2-2 5-2 8-1l2-2 1 3 1 4h-2l-1-2h-5l-1 2h-2l1-3Z" fill="#ffd978" strokeWidth="1" />
      <path d="M86 39c-2-2-5-2-8-1l-2-2-1 3-1 4h2l1-2h5l1 2h2l-1-3Z" fill="#ffd978" strokeWidth="1" />
      <path d="M3 86h94" strokeWidth="2.6" />
      {/* The bus. */}
      <g className="ca-ishtar-bus">
        <path d="M14 82V62c0-3 2-5 5-5h54c5 0 8 3 9 7l3 12v6Z" fill="#f4c92f" />
        <path d="M14 76h71v6H14Z" fill="#d9a71c" />
        <path d="M14 70h70" stroke="#2a1c10" strokeWidth="1.6" />
        <rect x="19" y="60" width="11" height="9" rx="1.5" fill="#cdeef2" />
        <rect x="33" y="60" width="11" height="9" rx="1.5" fill="#cdeef2" />
        <rect x="47" y="60" width="11" height="9" rx="1.5" fill="#cdeef2" />
        <path d="M62 60h11c3 0 5 2 5.5 4l1 5H62Z" fill="#cdeef2" />
        <circle cx="24.5" cy="65" r="3" fill="#e8b183" strokeWidth="1.5" />
        <circle cx="52.5" cy="65" r="3" fill="#c98a5c" strokeWidth="1.5" />
        <circle cx="68" cy="65" r="3" fill="#e8b183" strokeWidth="1.5" />
        <circle cx="26" cy="83" r="6" fill="#3a2a1c" />
        <circle cx="26" cy="83" r="2" fill="#efe0bd" strokeWidth="1.2" />
        <circle cx="70" cy="83" r="6" fill="#3a2a1c" />
        <circle cx="70" cy="83" r="2" fill="#efe0bd" strokeWidth="1.2" />
      </g>
      {/* The one child waving out of the window. */}
      <g className="ca-ishtar-bus">
        <circle cx="38.5" cy="63.5" r="3.2" fill="#e8b183" strokeWidth="1.5" />
        <g className="ca-ishtar-wave">
          <path d="M41 60c1-2.5 2-4.5 3-6.5" strokeWidth="3.6" stroke="#2a1c10" />
          <path d="M41 60c1-2.5 2-4.5 3-6.5" stroke="#e8b183" strokeWidth="1.6" />
          <circle cx="44.5" cy="52" r="2.4" fill="#e8b183" strokeWidth="1.4" />
        </g>
      </g>
    </CardSvg>
  )
}
