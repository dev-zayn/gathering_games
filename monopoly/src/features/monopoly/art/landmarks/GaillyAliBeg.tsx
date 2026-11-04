import { cn } from '@/lib/utils'
import { ink, type ArtProps } from './ink'

// The streaks fall by one period and start over; the rocks, the lip and the pool hide their ends.
const STREAKS = [32, 40, 48, 56, 64].flatMap((x, i) => [0, 22, 44, 66, 88].map((y) => ({ x, y: y - 18 + (i % 2 ? 11 : 0) })))

export function GaillyAliBeg({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <rect x="20" y="6" width="60" height="78" fill="#59c3e8" />
        <path d="M24 6 H30 V84 H24Z M70 6 H76 V84 H70Z" fill="#2f96c4" stroke="none" />
        <g className="lm-gaillyAliBeg-streaks" stroke="#fff8f0" strokeWidth="3.6" strokeLinecap="round">
          {STREAKS.map((s) => <path key={`${String(s.x)}-${String(s.y)}`} d={`M${String(s.x)} ${String(s.y)} V${String(s.y + 13)}`} />)}
        </g>
        <path d="M18 0 H82 V9 C66 5 34 5 18 9Z" fill="#7a6a5a" />
        <path d="M30 13 C34 7 66 7 70 13 C74 17 68 19 64 16 C60 20 54 20 50 16 C46 20 40 20 36 16 C32 19 26 17 30 13Z" fill="#fff8f0" />
        <path d="M0 6 L14 2 L26 6 L33 14 L28 28 L33 40 L27 54 L31 68 L25 84 L0 92Z" fill="#9a8a78" />
        <path d="M0 40 L12 34 L20 44 L14 58 L22 70 L14 86 L0 92Z" fill="#6e5f50" stroke="none" />
        <path d="M14 8 L24 12 L19 24 L24 36 L12 28Z M5 12 L10 22 L3 28Z" fill="#c4b6a4" stroke="none" />
        <path d="M0 6 L14 2 L26 6 L33 14 L28 28 L33 40 L27 54 L31 68 L25 84 L0 92" fill="none" />
        <path d="M100 6 L86 2 L74 6 L67 14 L72 28 L67 40 L73 54 L69 68 L75 84 L100 92Z" fill="#8a7a68" />
        <path d="M100 30 L90 26 L82 36 L88 52 L78 66 L86 86 L100 92Z" fill="#5e5044" stroke="none" />
        <path d="M84 8 L76 12 L80 22 L74 32 L86 26Z" fill="#b5a794" stroke="none" />
        <path d="M100 6 L86 2 L74 6 L67 14 L72 28 L67 40 L73 54 L69 68 L75 84 L100 92" fill="none" />
        <path d="M-2 10 C0 -4 12 -4 16 2 C22 -2 34 2 30 10 C24 12 18 10 12 12 C6 14 0 14 -2 10Z" fill="#46a03c" />
        <path d="M102 12 C100 -4 88 -4 84 2 C78 -2 66 2 70 10 C76 12 82 10 88 12 C94 14 100 14 102 12Z" fill="#46a03c" />
        <path d="M5 4 C8 1 12 1 15 4 M78 4 C82 1 88 1 91 4" fill="none" stroke="#85d060" strokeWidth="2.2" />
        <path d="M-2 56 C-2 48 8 46 12 52 C14 58 4 62 -2 60Z M102 46 C102 38 92 36 88 42 C86 48 96 52 102 50Z" fill="#3f9440" />
        <path d="M0 82 C20 74 80 74 100 82 L100 100 H0Z" fill="#59c3e8" />
        <path d="M0 92 C24 88 76 88 100 92 V100 H0Z" fill="#2f96c4" stroke="none" />
        <path d="M0 82 C20 74 80 74 100 82" fill="none" />
        <g className="lm-gaillyAliBeg-foam">
          <path d="M22 84 C20 76 30 74 34 78 C38 72 46 72 50 77 C54 72 62 72 66 78 C70 74 80 76 78 84 C72 90 28 90 22 84Z" fill="#fff8f0" />
        </g>
        <path d="M6 94 q4 -3 8 0 q4 3 8 0 M76 94 q4 -3 8 0 q4 3 8 0" fill="none" stroke="#e8fbff" strokeWidth="2" />
      </g>
    </svg>
  )
}
