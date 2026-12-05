import { Tile } from '../art'

/** A hand across the table: its tiles face down in a little fan, and how many. */
export function Backs({ count }: { count: number }) {
  const shown = Math.min(count, 7)
  return (
    <span className="flex items-center gap-1" aria-label={`${String(count)} أحجار`}>
      <span dir="ltr" className="flex -space-x-1.5">
        {Array.from({ length: shown }, (_, i) => (
          <Tile key={i} a={0} b={0} vertical back className="h-5 w-2.5 shrink-0" />
        ))}
      </span>
      <span className="font-num text-12 font-bold text-ink-soft tabular-nums">{count}</span>
    </span>
  )
}
