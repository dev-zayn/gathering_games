import { cn } from '@/lib/utils'

// The pips of a face on a 3×3 grid, cell by cell.
const FACES: Readonly<Record<number, readonly number[]>> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
}
const CELLS = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const

/** One die on paper: chunky, cream, dark pips. No value: the blank waiting for a roll. */
export function DiceFace({ value, className }: { value: number | null; className?: string }) {
  const on = FACES[value ?? 0] ?? []
  return (
    <span
      role="img"
      aria-label={value ? String(value) : 'زار'}
      className={cn('grid size-8 shrink-0 grid-cols-3 grid-rows-3 gap-px rounded-control border-2 border-paper-ink bg-paper-lit p-1 shadow-key', !value && 'opacity-50', className)}
    >
      {CELLS.map((c) => (
        <span key={c} className={cn('rounded-full', on.includes(c) && 'bg-paper-ink')} />
      ))}
    </span>
  )
}
