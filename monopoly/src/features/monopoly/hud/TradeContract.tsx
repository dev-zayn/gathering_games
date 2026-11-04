import { m, useReducedMotion } from 'framer-motion'
import { Check, PenLine, X } from 'lucide-react'
import type { MonopolyView, TradeView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { nameOf, playerOf } from '../lib/players'
import { sheets } from '../sheets/sheets-store'
import { Fuse } from './Fuse'
import { PaperEdge } from './PaperEdge'
import { TokenRing } from './TokenRing'
import { TradeList } from './TradeList'

/** An offer to this phone, rising as a contract: from whom, the two sides, the clock, and the three answers. */
export function TradeContract({ view, trade, now, more }: { view: MonopolyView; trade: TradeView; now: number; more: number }) {
  const still = useReducedMotion()
  const from = playerOf(view, trade.from)
  return (
    <m.section
      aria-label={`عرض من ${nameOf(view, trade.from)}`}
      initial={still ? false : { y: '100%', rotate: 3 }}
      animate={{ y: 0, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="fixed inset-x-0 bottom-0 z-52 mx-auto flex max-h-sheet max-w-md flex-col shadow-court"
    >
      <PaperEdge />
      <div className="paper-face -mt-px flex min-h-0 flex-1 flex-col">
        <header className="flex items-center gap-2 px-3 pb-1">
          <TokenRing token={from?.token ?? null} live className="size-11" />
          <h2 className="min-w-0 flex-1 font-deed text-20 leading-tight font-bold">{`عرض من ${from?.name ?? ''}`}</h2>
          {more > 0 && <span className="rounded-full bg-paper-ink px-2 text-12 font-semibold text-paper-lit">{`+${String(more)}`}</span>}
        </header>
        <div className="flex min-h-0 flex-1 divide-x divide-x-reverse divide-paper-soft/40 overflow-y-auto border-y border-paper-soft/40">
          <TradeList title="ينطيك" side={trade.give} />
          <TradeList title="ياخذ منك" side={trade.get} />
        </div>
      </div>
      <div className="palace-ground flex flex-col gap-2 border-t-2 border-gold-deep px-2.5 pt-2 pb-safe-3">
        <Fuse until={trade.until} now={now} />
        <div className="flex gap-1.5">
          <Button
            size="lg"
            variant="crimson"
            className="min-w-0 flex-1 px-1 font-decree text-16 font-normal"
            onClick={() => {
              realtime.act({ type: 'reject', id: trade.id })
            }}
          >
            <X />
            أرفض
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="min-w-0 flex-1 px-1 font-decree text-16 font-normal shadow-key"
            onClick={() => {
              sheets.open({ kind: 'trade', draft: { to: trade.from, give: trade.get, get: trade.give, answers: trade.id } })
            }}
          >
            <PenLine />
            غيّر العرض
          </Button>
          <Button
            size="lg"
            className="min-w-0 flex-1 jade-face px-1 font-decree text-18 font-normal text-white"
            onClick={() => {
              realtime.act({ type: 'accept', id: trade.id })
            }}
          >
            <Check />
            أقبل
          </Button>
        </div>
      </div>
    </m.section>
  )
}
