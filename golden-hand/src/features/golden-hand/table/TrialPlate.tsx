import { DEALERS, floorName } from '@shared/run'
import type { RunView } from '@shared/protocol'
import type { DealerId } from '@shared/run/types'
import { DealerArt } from '../art/dealers'
import { Sunburst } from '../art/props'
import { useShown } from '../fx/shown-store'
import { num } from '../lib/format'
import { dealerNow, trialLabel } from '../lib/run'
import { Counter } from './Counter'

const dealerName = (id: DealerId) => DEALERS[id].name

/** A token of what is left this trial: plays, throws. */
function Left({ label, n, tone }: { label: string; n: number; tone: 'points' | 'mult' }) {
  return (
    <span className="flex flex-col items-center leading-none">
      <span className={tone === 'points' ? 'grid size-9 place-items-center rounded-full border-2 border-clay-deep clay-face font-num text-18 font-bold text-paper-lit shadow-key' : 'grid size-9 place-items-center rounded-full border-2 border-turquoise-deep turquoise-face font-num text-18 font-bold text-paper-lit shadow-key'}>
        {n}
      </span>
      <span className="mt-0.5 text-10 font-semibold text-ink-soft">{label}</span>
    </span>
  )
}

/**
 * The trial at the top of the table: who stands in the way and what it asks, the
 * points gathered so far (running up as a play lands), and the plays and throws left.
 */
export function TrialPlate({ run }: { run: RunView }) {
  const shown = useShown()
  const dealer = dealerNow(run)
  const reached = shown.total >= run.target
  return (
    <section aria-label="الطاولة" className="flex items-center gap-2 rounded-card border-2 border-gold-deep/70 wood-face px-2 py-1.5 shadow-slab">
      <span className="grid size-12 shrink-0 place-items-center">
        {dealer ? <DealerArt id={dealer} className="size-12" /> : <Sunburst className="size-11" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-11 font-semibold text-ink-soft">{`${floorName(run.floor)} · ${trialLabel(run, dealerName)}`}</p>
        <p className="flex items-baseline gap-1.5 leading-tight">
          <Counter value={shown.total} className={reached ? 'font-num text-28 font-bold text-jade' : 'font-num text-28 font-bold text-gold-lit'} />
          <span className="text-12 font-semibold text-ink-faint">{`من ${num(run.target)}`}</span>
        </p>
      </div>
      <Left label="لعبات" n={run.plays} tone="points" />
      <Left label="رميات" n={run.discards} tone="mult" />
    </section>
  )
}
