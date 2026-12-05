import { SIZE, type Colour } from '@shared/ludo'
import { cn } from '@/lib/utils'
import { pointOf } from './layout'

export interface Target {
  colour: Colour
  progress: number
  pawn: number
}

const BG: Readonly<Record<Colour, string>> = { 0: 'bg-red', 1: 'bg-green', 2: 'bg-yellow', 3: 'bg-blue' }

/** Where each pawn this phone may move would land: a pulsing dot on its square. */
export function Targets({ targets, turns }: { targets: readonly Target[]; turns: number }) {
  return (
    <>
      {targets.map((t) => {
        const { r, c } = pointOf(t.colour, t.progress, t.pawn, turns)
        return (
          <span
            key={`${String(t.pawn)}-${String(t.progress)}`}
            aria-hidden
            className="pointer-events-none absolute size-[5%] -translate-x-1/2 -translate-y-1/2 animate-breathe rounded-full border-2 border-paper-ink bg-paper-lit shadow-key"
            style={{ left: `${String((c / SIZE) * 100)}%`, top: `${String((r / SIZE) * 100)}%` }}
          >
            <span className={cn('absolute inset-[3px] rounded-full', BG[t.colour])} />
          </span>
        )
      })}
    </>
  )
}
