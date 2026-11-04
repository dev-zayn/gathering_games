import { CardSvg, type CardArtProps } from './CardSvg'

/** The street's generator, a nest of wires, and the bill they all lead back to. */
export function ArtGenerator(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The pole. */}
      <path d="M84 94V6" strokeWidth="6" />
      <path d="M84 94V6" stroke="#8a5a34" strokeWidth="2.4" />
      <path d="M74 12h20" strokeWidth="3" />
      {/* The nest of wires. */}
      <g strokeWidth="1.6">
        <path d="M84 14c-14-2-24 2-28 12s6 12 8 6-10-8-14 2 4 12 8 6-6-10-8 0" stroke="#d8342c" />
        <path d="M84 14c-10 6-14 6-20 2s-14 2-12 8 12 6 10-2-14-4-14 8" stroke="#2450c4" />
        <path d="M84 14C72 20 68 12 58 16s-6 16 2 14 2-12-8-8-4 14 0 20" stroke="#2a1c10" />
      </g>
      {/* Exhaust. */}
      <g fill="#6b6b78" strokeWidth="1.8">
        <circle className="ca-generator-puff" cx="20" cy="34" r="5" />
        <circle className="ca-generator-puff ca-generator-puff-b" cx="13" cy="20" r="7" />
        <circle className="ca-generator-puff ca-generator-puff-c" cx="26" cy="12" r="4" />
      </g>
      {/* The machine, roaring. */}
      <g className="ca-generator-shake">
        <path d="M16 54V40h7v14Z" fill="#3a3a48" />
        <rect x="8" y="52" width="66" height="32" rx="3" fill="#2f8a63" />
        <path d="M8 74h66v7a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3Z" fill="#23704f" stroke="none" />
        <rect x="8" y="52" width="66" height="32" rx="3" />
        <path d="M46 58h22M46 64h22M46 70h22" strokeWidth="2.2" />
        <circle cx="27" cy="66" r="11" fill="#e3b23c" />
        <circle cx="27" cy="66" r="5.4" fill="#3a3a48" strokeWidth="1.6" />
        <path d="M48 44h-6v8M52 44v8" strokeWidth="2.4" />
        <path d="M8 88h66" strokeWidth="4" />
      </g>
      {/* The racket. */}
      <path className="ca-generator-roar" d="M3 58c-2 4-2 10 0 14M77 46c4 1 7 3 8 6" strokeWidth="2" />
      {/* The kerb. */}
      <path d="M3 94h94" strokeWidth="3" />
      <path d="M4 91h6M70 91h6" strokeWidth="2.6" />
      {/* The bill, pinned to the pole. */}
      <g className="ca-generator-bill">
        <path d="M70 36h24v30l-4-3-4 3-4-3-4 3-4-3-4 3Z" fill="#fbf4df" />
        <path d="M74 42h16" stroke="#c2281d" strokeWidth="2.4" />
        <path d="M74 49h16M74 55h10" stroke="#6b5536" strokeWidth="1.8" />
        <circle cx="82" cy="36" r="2.2" fill="#c2281d" strokeWidth="1.3" />
      </g>
    </CardSvg>
  )
}
