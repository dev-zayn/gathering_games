import { m, useReducedMotion } from 'framer-motion'
import type { MonopolyView } from '@shared/protocol'
import { realtime } from '@/lib/realtime/connection'
import { colorOf, playerOf } from '../lib/players'
import { Fuse } from './Fuse'
import { TokenRing } from './TokenRing'

/**
 * On the owner's phone, over any sheet: an urgent key in their colour. If they don't ask before the next roll, the rent is gone.
 * It stands on this phone's own decision (`--dock-lift`): the owner is often the next to roll, and must see both keys.
 */
export function AskRentKey({ view, now }: { view: MonopolyView; now: number }) {
  const still = useReducedMotion()
  const mine = view.rents.filter((r) => r.owner === view.players.find((p) => p.you)?.id)
  const rent = mine[0]
  if (!rent) return null
  // One ask collects them all: a double can land the same payer on two of their deeds.
  const amount = mine.reduce((sum, r) => sum + r.amount, 0)
  const holdUntil = Math.max(...mine.map((r) => r.holdUntil))
  const owner = playerOf(view, rent.owner)
  const payer = playerOf(view, rent.payer)
  return (
    <m.div
      initial={still ? false : { scale: 0.3, y: 40 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 520, damping: 24 }}
      className="fixed inset-x-3 bottom-[calc(--spacing(34)+var(--dock-lift,0px))] z-55 mx-auto max-w-sm pb-safe-0"
    >
      <m.button
        type="button"
        data-own-feedback
        aria-label={`اطلب الإيجار من ${payer?.name ?? ''}: ${String(amount)}`}
        onClick={() => {
          realtime.act({ type: 'askRent' })
        }}
        animate={still ? undefined : { rotate: [-1.2, 1.2, -0.8, 1, -1.2], scale: [1, 1.025, 1] }}
        transition={{ repeat: Infinity, duration: 0.7, ease: 'easeInOut' }}
        whileTap={{ scale: 0.94 }}
        className="flex w-full flex-col gap-1.5 rounded-sheet border-3 border-paper-ink p-2 shadow-key outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        style={{ backgroundColor: colorOf(owner) }}
      >
        <span className="flex w-full items-center gap-2.5">
          <TokenRing token={payer?.token ?? null} live className="size-12" />
          <span className="min-w-0 flex-1 text-start font-decree text-24 leading-none text-paper-lit text-outline">اطلب الإيجار!</span>
          <span dir="ltr" className="font-decree text-32 leading-none text-paper-lit text-outline">
            {amount}
          </span>
        </span>
        <Fuse until={holdUntil} now={now} />
      </m.button>
    </m.div>
  )
}
