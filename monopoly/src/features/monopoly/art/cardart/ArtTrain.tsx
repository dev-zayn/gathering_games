import { CardSvg, type CardArtProps } from './CardSvg'

/** The train pulling out, and a man with a case who is not going to make it. */
export function ArtTrain(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* Smoke. */}
      <g fill="#b8b0a0">
        <circle className="ca-train-puff" cx="18" cy="26" r="4.6" />
        <circle className="ca-train-puff ca-train-puff-b" cx="11" cy="19" r="6.4" />
        <circle className="ca-train-puff ca-train-puff-c" cx="24" cy="13" r="5" />
      </g>
      {/* A palm going by. */}
      <path d="M84 62c-1-12 0-24 3-34" strokeWidth="3.4" stroke="#8a5a34" />
      <path d="M87 28c-5-4-11-4-14 0M87 28c-4-1-9 2-10 7M87 28c1-5-1-9-4-11M87 28c4-3 8-3 10 0M87 28c3 0 6 3 7 6" stroke="#1f9d55" strokeWidth="3" />
      {/* The rails. */}
      <path d="M3 84h94" strokeWidth="3" />
      <path d="M9 84v4M23 84v4M37 84v4M51 84v4M65 84v4M79 84v4M93 84v4" strokeWidth="2.4" />
      <g className="ca-train-body">
        {/* The engine, nose to the left. */}
        <path d="M12 44h34v30H12Z" fill="#1f9d55" />
        <path d="M12 58h34v6H12Z" fill="#d8342c" />
        <path d="M46 34h22v40H46Z" fill="#17804a" />
        <path d="M43 32h28v5H43Z" fill="#c8553d" />
        <rect x="50" y="41" width="14" height="12" rx="2" fill="#ffe39a" />
        <path d="M50 58h14" stroke="#ffd978" strokeWidth="2" />
        <path d="M13 36h7l1 8h-9Z" fill="#3a2a1c" />
        <path d="M11 33h11v4H11Z" fill="#3a2a1c" />
        <path d="M30 37a4 4 0 0 1 8 0v7h-8Z" fill="#e3b23c" />
        <circle cx="12" cy="52" r="3.4" fill="#ffe39a" />
        <path d="M12 74H4l8-8Z" fill="#c2281d" />
        <path d="M8 76h62" strokeWidth="2.8" />
      </g>
      {[20, 38, 58].map((x) => (
        <g key={x} className="ca-train-wheel">
          <circle cx={x} cy="78" r="7" fill="#3a2a1c" />
          <path d={`M${String(x - 5)} 78h10M${String(x)} 73v10`} stroke="#e3b23c" strokeWidth="1.6" />
        </g>
      ))}
      {/* The man, the case. */}
      <g className="ca-train-man">
        <circle cx="82" cy="58" r="4.4" fill="#e8b183" />
        <path d="M77 60h1.5M76.5 57c2-3.6 8-4.4 10-.5" stroke="#2a1c10" />
        <path d="M78 63c3-1 7 0 8 2l-1 9h-7Z" fill="#fbf4df" />
        <path d="M80 73l-4 10M84 73l5 10" strokeWidth="2.8" />
        <path d="M79 65 71 58" strokeWidth="2.8" />
        <rect x="87" y="70" width="10" height="8" rx="1.5" fill="#8a5a34" />
        <path d="M85 66 91 70" strokeWidth="2.4" />
      </g>
    </CardSvg>
  )
}
