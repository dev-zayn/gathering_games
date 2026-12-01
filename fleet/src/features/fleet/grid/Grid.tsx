import type { ReactNode } from 'react'
import { ROW_LETTERS } from '@shared/fleet'
import { CELLS, SIZE, type Cell, type Known } from '@shared/fleet/types'
import { cn } from '@/lib/utils'
import { AimMark, HitMark, MissMark, ScanMark, SunkMark } from '../art/marks'

export type GridId = 'mine' | 'theirs'

interface Props {
  id: GridId
  /** What lies on each cell, as this phone shows it. */
  marks: readonly Known[]
  /** Cells a scan said hold a craft. */
  found?: readonly Cell[]
  /** The aim's pattern, and its centre. */
  aim?: readonly Cell[]
  aimAt?: Cell | null
  /** Taps on a cell (the grid is a key only with this). */
  onCell?: (cell: Cell) => void
  /** Crafts and anything else drawn over the cells, under the marks. */
  children?: ReactNode
  small?: boolean
  label: string
}

const COLS = Array.from({ length: SIZE }, (_, i) => i + 1)

/**
 * A 9 × 9 grid, left to right inside the Arabic page (A1 top-left), the row letters
 * down its side and the column numbers along its top. Each cell carries `data-cell`
 * (the theatre aims at it); a mark shows what an attack left there.
 */
export function Grid({ id, marks, found = [], aim = [], aimAt = null, onCell, children, small, label }: Props) {
  return (
    <div dir="ltr" data-grid={id} className="grid w-full grid-cols-[auto_1fr] grid-rows-[auto_1fr] gap-0.5">
      <span />
      <div className="grid grid-cols-9">
        {COLS.map((n) => (
          <span key={n} className={cn('text-center font-num font-bold leading-none text-ink-faint', small ? 'text-9' : 'text-11')}>
            {n}
          </span>
        ))}
      </div>
      <div className="grid grid-rows-9">
        {Array.from({ length: SIZE }, (_, r) => ROW_LETTERS.charAt(r)).map((l) => (
          <span key={l} className={cn('grid place-items-center pe-0.5 font-num font-bold leading-none text-ink-faint', small ? 'text-9' : 'text-11')}>
            {l}
          </span>
        ))}
      </div>
      <div
        role="grid"
        aria-label={label}
        className={cn('relative aspect-square w-full overflow-hidden rounded-control border-2 bg-sea', small ? 'border-lapis' : 'border-lapis-lit')}
      >
        <div className="absolute inset-0 grid grid-cols-9 grid-rows-9">
          {Array.from({ length: CELLS }, (_, cell) => (
            <button
              key={cell}
              type="button"
              data-cell={cell}
              data-own-feedback
              disabled={!onCell}
              aria-label={`${ROW_LETTERS[Math.floor(cell / SIZE)] ?? ''}${String((cell % SIZE) + 1)}`}
              onClick={() => onCell?.(cell)}
              className={cn(
                'border-r border-b border-sea-lit/70 outline-none',
                onCell ? 'cursor-crosshair active:bg-gold/20' : 'cursor-default',
                found.includes(cell) && marks[cell] === 'unknown' && 'bg-cyan/15',
              )}
            />
          ))}
        </div>
        {children}
        <div aria-hidden className="pointer-events-none absolute inset-0 grid grid-cols-9 grid-rows-9">
          {Array.from({ length: CELLS }, (_, cell) => {
            const m = marks[cell]
            const aimed = aim.includes(cell)
            return (
              <span key={cell} className="relative grid place-items-center">
                {m === 'miss' && <MissMark className="size-[70%]" />}
                {m === 'hit' && <HitMark className="size-[86%]" />}
                {m === 'sunk' && <SunkMark className="size-[80%]" />}
                {m === 'unknown' && found.includes(cell) && <ScanMark className="size-[60%] opacity-80" />}
                {aimed && <AimMark className={cn('absolute size-[92%]', cell === aimAt ? 'opacity-100' : 'opacity-60')} />}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}
