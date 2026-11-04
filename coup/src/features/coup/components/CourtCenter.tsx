import { Hourglass } from 'lucide-react'
import type { CoupView } from '@shared/protocol'
import { Coin } from '@/components/art/Coin'
import { PHASE_MS } from '../lib/timing'
import { CardBack } from './CardBack'
import { ClaimBoard } from './ClaimBoard'
import { Countdown } from './Countdown'

interface Props {
  view: CoupView
  me: string
  now: number
}

/** What the table waits on, said of someone else or of this phone. */
const PHASE_WORDS: Partial<Record<CoupView['phase'], [string, string]>> = {
  lose: ['يختار ورقة يخسرها', 'تختار ورقة تخسرها'],
  exchange: ['يبدّل ورقه ويّا البلاط', 'تبدّل ورقك ويّا البلاط'],
  examine: ['يفتّش ورقة', 'تفتّش ورقة'],
}

/**
 * The middle of the table: the treasury's coins on one side, the court's
 * deck on the other, and between them the move in the air (or whose turn
 * it is, with the fuse). The coins and cards that fly start and land here.
 */
export function CourtCenter({ view, me, now }: Props) {
  const name = (id: string) => (id === me ? 'إنت' : (view.seats.find((s) => s.id === id)?.name ?? '؟'))
  const who = view.losing?.who ?? view.turn
  const words = PHASE_WORDS[view.phase]
  const note = view.phase === 'turn' ? (view.turn === me ? 'دورك' : `دور ${name(view.turn)}`) : words && `${name(who)} ${words[who === me ? 1 : 0]}`
  return (
    <section aria-label="البلاط" className="flex items-stretch gap-2">
      <div data-fx="treasury" className="flex w-14 shrink-0 flex-col items-center justify-center gap-1 rounded-card border border-gold/25 bg-velvet-deep py-2">
        <span aria-hidden className="relative h-7 w-8">
          <Coin className="absolute start-0 bottom-0 size-5" />
          <Coin className="absolute end-0 bottom-0.5 size-5" />
          <Coin className="absolute start-1.5 top-0 size-5" />
        </span>
        <span className="text-10 text-ink-faint">الخزنة</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center">
        {view.claim && (view.phase === 'respond' || view.phase === 'blocked') ? (
          // A new claim unrolls afresh; a block or a pass on the same one only redraws it.
          <ClaimBoard
            key={`${String(view.gameNo)}-${view.claim.actor}-${view.claim.action}-${view.claim.target ?? ''}`}
            claim={view.claim}
            view={view}
            me={me}
            now={now}
          />
        ) : note ? (
          <div key={`${view.phase}-${who}`} className="flex animate-lay-down flex-col gap-2 rounded-card border border-hairline bg-velvet px-3 py-2.5 shadow-slab">
            <p className="flex items-center gap-2 truncate text-16 font-bold text-ink">
              <Hourglass aria-hidden className="size-4 shrink-0 text-gold" />
              {note}
            </p>
            <Countdown until={view.until} now={now} total={PHASE_MS[view.phase]} />
          </div>
        ) : null}
      </div>

      <div data-fx="court" className="flex w-14 shrink-0 flex-col items-center justify-center gap-1 rounded-card border border-gold/25 bg-velvet-deep py-2">
        <span aria-hidden className="relative h-9 w-7">
          <CardBack size="sm" className="absolute inset-0 -rotate-6" />
          <CardBack size="sm" className="absolute inset-0 rotate-3" />
        </span>
        <span className="text-10 text-ink-faint tabular-nums">{`البلاط ${String(view.court)}`}</span>
      </div>
    </section>
  )
}
