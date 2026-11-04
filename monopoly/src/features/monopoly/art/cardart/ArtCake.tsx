import { CardSvg, type CardArtProps } from './CardSvg'

const CANDLES = [
  { x: 30, c: '#e0559a', d: 'ca-cake-flame' },
  { x: 44, c: '#59c3e8', d: 'ca-cake-flame ca-cake-flame-b' },
  { x: 58, c: '#f4c92f', d: 'ca-cake-flame ca-cake-flame-c' },
  { x: 72, c: '#4fd18a', d: 'ca-cake-flame ca-cake-flame-b' },
]

/** Happy birthday, everyone owes you ten. */
export function ArtCake(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The candles. */}
      {CANDLES.map((k) => (
        <g key={k.x}>
          <rect x={k.x - 2.5} y="24" width="5" height="16" rx="1" fill={k.c} strokeWidth="1.8" />
          <path className={k.d} d={`M${String(k.x)} 8c-3 4-5 7-5 10a5 5 0 0 0 10 0c0-3-2-6-5-10Z`} fill="#ffb84d" strokeWidth="1.8" />
          <path d={`M${String(k.x)} 15c-1 2-1.6 3-1.6 4a1.6 1.6 0 0 0 3.2 0c0-1-.6-2-1.6-4Z`} fill="#fff4b8" stroke="none" />
        </g>
      ))}
      {/* The top tier and its icing. */}
      <path d="M18 40c0-2 2-3 4-3h56c2 0 4 1 4 3v18H18Z" fill="#fbe7c8" />
      <path d="M18 42c0-3 2-5 5-5h54c3 0 5 2 5 5v4c0 2-3 3-5 3s-3-2-3-3c-1 4-2 8-5 8s-4-4-5-7c-1 2-3 3-5 3s-4-1-5-3c-1 5-2 11-6 11s-5-6-5-10c-2 2-4 2-6 1-1 3-3 6-5 6s-3-3-3-6c-2 1-4 0-6-2Z" fill="#f4a4c8" />
      {/* The bottom tier. */}
      <path d="M10 60c0-2 2-3 4-3h72c2 0 4 1 4 3v24H10Z" fill="#c98a4b" />
      <path d="M10 70h80" stroke="#fbe7c8" strokeWidth="4.4" />
      <path d="M10 67h80M10 73h80" strokeWidth="1.5" />
      {/* Pomegranate seeds on the side. */}
      <circle cx="24" cy="78" r="2.4" fill="#c2281d" strokeWidth="1.3" />
      <circle cx="42" cy="79" r="2.4" fill="#c2281d" strokeWidth="1.3" />
      <circle cx="60" cy="78" r="2.4" fill="#c2281d" strokeWidth="1.3" />
      <circle cx="78" cy="79" r="2.4" fill="#c2281d" strokeWidth="1.3" />
      {/* The plate. */}
      <path d="M3 84h94c0 5-4 9-9 9H12c-5 0-9-4-9-9Z" fill="#59c3e8" />
      <path d="M14 88h72" stroke="#cdeef2" strokeWidth="2" />
    </CardSvg>
  )
}
