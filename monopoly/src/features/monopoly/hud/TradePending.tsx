import { X } from 'lucide-react'
import type { MonopolyView, TradeView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { playerOf } from '../lib/players'
import { Seconds } from './Seconds'
import { TokenRing } from './TokenRing'

/** This phone's own offer while it waits: a small paper under the rail, with the clock and a way to take it back. */
export function TradePending({ view, trade, now }: { view: MonopolyView; trade: TradeView; now: number }) {
  const to = playerOf(view, trade.to)
  return (
    <aside aria-label="عرضك ينتظر" className="fixed inset-s-1.5 top-22 z-35 flex animate-lay-down items-center gap-1 rounded-control paper-face py-0.5 ps-1 pe-0.5 shadow-court">
      <TokenRing token={to?.token ?? null} className="size-7 border-2 shadow-none" />
      <p className="flex flex-col text-11 leading-tight font-semibold">
        عرضك ينتظر
        <Seconds until={trade.until} now={now} className="text-13 leading-none text-paper-soft" />
      </p>
      <Button
        variant="ghost"
        size="icon"
        aria-label="اسحب العرض"
        className="text-crimson"
        onClick={() => {
          realtime.act({ type: 'cancelOffer', id: trade.id })
        }}
      >
        <X />
      </Button>
    </aside>
  )
}
