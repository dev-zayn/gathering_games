import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

// Jawad Salim's bronzes as plain dark shapes along the long white slab: a horse
// first, the crowd rising, the figure in the middle breaking out with its arms up.
const FIGURES = [
  'M6 46 L7 39 L5 37.5 L7 34 L13 33.5 L18 33.5 L22 30.5 L25 31 L23 35 L22 39 L23 46 L20.6 46 L20 40 L12 40 L11 46Z M13 33.5 L14 28.5 L17 27 L18 29.5 L16.4 33.5Z',
  'M28 46 L29 38 L27 31 L25.4 28 L27 27 L30.5 31.5 L33 31.5 L35 25 L37 25 L35.4 34 L35.4 38 L37 46 L34.4 46 L33 40 L31.6 46Z',
  'M40 46 C40 41 41 38 44.6 36.4 L43 34.8 L44 33.2 L47.4 34 L49 38 L51 46Z',
  'M53.4 46 L52.6 36.4 L47.4 29 L49 27.4 L53.4 31.4 L56 31.4 L60.4 25 L62 26.6 L58.6 34.6 L59.4 46 L57 46 L56.4 38.8 L55.6 46Z',
  'M64.6 46 L65.4 38 L63.8 33.2 L67 30.8 L70.2 33.2 L70.2 38 L73.4 46 L71 46 L67.8 39.6 L67 46Z',
  'M76.6 46 L77.4 36.4 L75.8 31.6 L79 30 L82.2 31.6 L83.8 36.4 L85.4 36.4 L86.2 26.8 L87.8 26.8 L87.5 39.6 L82.2 39.6 L83 46 L80.6 46 L79.8 40.4 L79 46Z',
] as const
const HEADS = [
  [31.8, 28.4], [46.2, 31.2], [54.9, 28.2], [67, 28], [79, 27.4],
] as const

export function Freedom({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M0 80 C20 76 80 76 100 80 V98 H0Z" fill="#6cb04a" />
        <path d="M0 90 C24 87 76 87 100 90 V98 H0Z" fill="#46903c" stroke="none" />
        <path d="M0 80 C20 76 80 76 100 80" fill="none" />
        <circle cx="14" cy="88" r="2.4" fill="#d8342c" strokeWidth="1.4" />
        <circle cx="24" cy="91" r="2.4" fill="#f4c92f" strokeWidth="1.4" />
        <circle cx="76" cy="91" r="2.4" fill="#d8342c" strokeWidth="1.4" />
        <circle cx="86" cy="88" r="2.4" fill="#f4c92f" strokeWidth="1.4" />
        <rect x="12" y="73" width="76" height="6" rx="1.4" fill="#d6cfb8" />

        <rect x="19" y="49" width="13" height="25" fill="#ece5d0" />
        <rect x="68" y="49" width="13" height="25" fill="#ece5d0" />
        <rect x="27" y="50" width="5" height="23" fill="#b5ad96" stroke="none" />
        <rect x="76" y="50" width="5" height="23" fill="#b5ad96" stroke="none" />
        <rect x="19" y="49" width="13" height="25" fill="none" />
        <rect x="68" y="49" width="13" height="25" fill="none" />

        <rect x="1.5" y="22" width="97" height="28" rx="1.4" fill="#fdf9ec" strokeWidth="2.6" />
        <rect x="3" y="46.4" width="94" height="2.6" fill="#c9c1a8" stroke="none" />
        <g fill="#3c2c1e" stroke="none">
          {FIGURES.map((d) => <path key={d} d={d} />)}
          {HEADS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" />)}
        </g>
        <path d="M2.5 46.4 H97.5" {...fine} stroke="#3c2c1e" strokeWidth="1.2" />
        <g className="lm-freedom-bird">
          <path d="M22 11 Q27 4 33 9 Q39 4 44 11 Q39 9 33 14 Q27 9 22 11Z" fill="#2a1c10" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  )
}
