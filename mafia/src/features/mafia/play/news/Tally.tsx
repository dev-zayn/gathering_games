import type { Tally as TallyLine } from '@shared/protocol'

/** Strokes for a count, in fives: ||||| ||. */
const marks = (n: number) => `${'||||| '.repeat(Math.floor(n / 5))}${'|'.repeat(n % 5)}`.trim()

/** How the town voted: each name with its strokes chalked up, the most first. */
export function Tally({ tally }: { tally: readonly TallyLine[] }) {
  const rows = [...tally].sort((a, b) => b.votes - a.votes)
  if (rows.length === 0) return null
  return (
    <ul aria-label="الأصوات" className="flex flex-col gap-1">
      {rows.map((t) => (
        <li key={t.name} className="flex items-center gap-2 border-b border-dashed border-hairline pb-1 last:border-b-0">
          <span className="min-w-0 flex-1 truncate font-display text-17 leading-snug">{t.name}</span>
          <span aria-hidden dir="ltr" className="font-display text-17 tracking-widest text-ink-soft">
            {marks(t.votes)}
          </span>
          <span className="w-5 text-center font-display text-17">{String(t.votes)}</span>
        </li>
      ))}
    </ul>
  )
}
