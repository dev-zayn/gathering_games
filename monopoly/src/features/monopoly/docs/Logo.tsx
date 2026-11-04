import { useId } from 'react'
import { cn } from '@/lib/utils'
import { TABU_BOX, TABU_PATH } from './logo-path'

const SPLATTER: readonly (readonly [number, number, number])[] = [
  [19, 34, 3.4],
  [12, 44, 1.7],
  [27, 22, 1.9],
  [229, 124, 3.2],
  [236, 112, 1.6],
  [216, 139, 1.9],
  [205, 18, 2.4],
  [214, 27, 1.2],
  [34, 142, 2.1],
  [24, 133, 1.1],
]

const SCALE = 0.12
const WORD = `translate(${String(120 - ((TABU_BOX.x + TABU_BOX.w / 2) * SCALE))} ${String(92 - ((TABU_BOX.y + TABU_BOX.h / 2) * SCALE))}) scale(${String(SCALE)})`

/**
 * The wordmark: «طابو» in gold under a thick dark outline, on a red rubber stamp
 * tilted a little, a small palm over it and the ink flecked round the edge. An
 * official stamp and a poster at once. `ghost` is its faint unstamped outline.
 */
export function TabuLogo({ ghost, className }: { ghost?: boolean; className?: string }) {
  const rough = useId()
  if (ghost) {
    return (
      <svg viewBox="0 0 240 170" className={cn('art', className)} aria-hidden fill="none" stroke="#6b5536" strokeLinejoin="round" strokeLinecap="round">
        <g transform="rotate(-6 120 85)">
          <ellipse cx="120" cy="85" rx="107" ry="72" strokeWidth="2" strokeDasharray="5 5" />
          <ellipse cx="120" cy="85" rx="96" ry="62" strokeWidth="1" />
          {/* Drawn fat, then filled back with the paper: one clean outline over the letters' overlapping strokes. */}
          <path d={TABU_PATH} transform={WORD} strokeWidth="26" />
          <path d={TABU_PATH} transform={WORD} fill="#f3e7c9" stroke="#f3e7c9" strokeWidth="10" />
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 240 170" className={cn('art', className)} role="img" aria-label="طابو" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <mask id={rough}>
          <rect width="240" height="170" fill="#fff" />
          {/* The rubber's worn spots, where the ink did not take. */}
          <g fill="#000">
            <path d="M34 66l9-2 2 3-8 3ZM198 44l7 3-1 3-7-3ZM176 134l11-4 1 3-10 4ZM62 134l9 3-1 3-9-3ZM88 25l12-1v3l-12 1ZM214 86l2 11-3 1-2-11ZM27 92l2 9-3 1-2-9Z" />
          </g>
        </mask>
      </defs>
      <g fill="#c2281d">
        {SPLATTER.map(([x, y, r]) => (
          <circle key={`${String(x)}-${String(y)}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      <g transform="rotate(-6 120 85)">
        <g mask={`url(#${rough})`}>
          <ellipse cx="120" cy="85" rx="108" ry="73" fill="#7c130c" />
          <ellipse cx="120" cy="85" rx="104" ry="69" fill="#d2301f" />
          <ellipse cx="120" cy="85" rx="95" ry="60.5" fill="none" stroke="#ffd978" strokeWidth="2.4" />
          <ellipse cx="120" cy="85" rx="90.5" ry="56.5" fill="none" stroke="#ffd978" strokeWidth="0.9" strokeDasharray="2 3.4" />
        </g>
        {/* The palm on the crest. */}
        <g stroke="#2a1c10" strokeWidth="1.6">
          <path d="M120 44c-.5-5 0-8 1-11" stroke="#ffd978" strokeWidth="2.6" />
          <path d="M121 33c-4-3-8-3-11 0M121 33c-3-.6-6 1-7 4.5M121 33c.6-3-.6-6-3-8M121 33c3-3 7-3 10 0M121 33c2.5-.4 5 2 6 5" stroke="#ffd978" strokeWidth="2.2" fill="none" />
        </g>
        {/* Two little stars in the word's gaps. */}
        <path d="M42 86l2 4.4 4.8.4-3.6 3.2 1 4.8-4.2-2.4-4.2 2.4 1-4.8-3.6-3.2 4.8-.4Z" fill="#ffd978" transform="translate(32 -34)" />
        <path d="M42 86l2 4.4 4.8.4-3.6 3.2 1 4.8-4.2-2.4-4.2 2.4 1-4.8-3.6-3.2 4.8-.4Z" fill="#ffd978" transform="translate(138 35)" />
        {/* The word: a hard shadow, the thick outline, the gold. */}
        <g transform="translate(2.6 3.2)">
          <path d={TABU_PATH} transform={WORD} fill="#2a1c10" stroke="#2a1c10" strokeWidth="58" />
        </g>
        <path d={TABU_PATH} transform={WORD} fill="#2a1c10" stroke="#2a1c10" strokeWidth="50" />
        <path d={TABU_PATH} transform={WORD} fill="#f0bd4b" />
      </g>
    </svg>
  )
}
