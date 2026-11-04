import { ShieldCheck, Swords } from 'lucide-react'
import { ACTION_NAMES, ROLE_NAMES } from '@shared/data/names'
import type { CoupClaim, CoupView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { PHASE_MS } from '../lib/timing'
import { ROLE_STYLE } from '../lib/roles'
import { Countdown } from './Countdown'
import { Emblem } from './Emblem'

interface Props {
  claim: CoupClaim
  view: CoupView
  me: string
  now: number
}

/**
 * The move in the air, as a proclamation unrolled on the table: who
 * claims which character for what (and at whom), the block on it if
 * there is one, who the table still waits on, and the fuse.
 */
export function ClaimBoard({ claim, view, me, now }: Props) {
  const name = (id: string | null) => (id === me ? 'إنت' : (view.seats.find((s) => s.id === id)?.name ?? '؟'))
  const role = claim.role
  const open = view.phase === 'respond' || view.phase === 'blocked'
  const waiting = claim.waiting.filter((id) => id !== me).map(name)
  return (
    <section
      aria-live="polite"
      className={cn('flex animate-unroll flex-col gap-2 rounded-card border bg-velvet-raised px-3 py-2.5 shadow-slab', role ? ROLE_STYLE[role].border : 'border-gold/40')}
    >
      <div className="flex items-center gap-3">
        <span className={cn('grid size-12 shrink-0 place-items-center rounded-control border', role ? ROLE_STYLE[role].chip : 'border-gold/40 bg-gold-soft text-gold-lit')}>
          {role ? <Emblem role={role} className="w-8" /> : <Swords aria-hidden className="size-6" />}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="truncate font-decree text-17 leading-tight font-bold text-ink">
            {role ? `«أنا ${ROLE_NAMES[role]}»` : ACTION_NAMES[claim.action]}
          </p>
          <p className="truncate text-13 text-ink-soft">
            {`${name(claim.actor)} · ${ACTION_NAMES[claim.action]}`}
            {claim.target && <span className="text-crimson-lit">{` ← ${name(claim.target)}`}</span>}
          </p>
        </div>
        {claim.proven && (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-jade-soft px-2 py-0.5 text-11 font-semibold text-jade">
            <ShieldCheck aria-hidden className="size-3.5" />
            طلع صادق
          </span>
        )}
      </div>

      {claim.block && (
        <div className={cn('flex animate-lay-down items-center gap-2.5 rounded-control border px-2.5 py-1.5', ROLE_STYLE[claim.block.role].chip)}>
          <Emblem role={claim.block.role} className="w-6" />
          <p className="min-w-0 flex-1 truncate text-13 font-semibold">{`${name(claim.block.by)} يصدّه: «أنا ${ROLE_NAMES[claim.block.role]}»`}</p>
        </div>
      )}

      {open && (
        <>
          <p className="truncate text-12 text-ink-faint">
            {waiting.length > 0 ? `ننتظر: ${waiting.join('، ')}` : claim.waiting.includes(me) ? 'ننتظر ردّك' : 'دا يمشي…'}
          </p>
          <Countdown until={view.until} now={now} total={PHASE_MS[view.phase]} />
        </>
      )}
    </section>
  )
}
