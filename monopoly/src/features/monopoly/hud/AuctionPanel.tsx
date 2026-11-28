import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { Folder } from 'lucide-react'
import type { MonopolyView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { useBusy } from '@/features/monopoly/fx/busy-store'
import { Gavel } from '@/features/monopoly/art/props'
import { haptic } from '@/lib/miniapp'
import { cn } from '@/lib/utils'
import { playerOf } from '../lib/players'
import { sheets } from '../sheets/sheets-store'
import { AuctionLot } from './AuctionLot'
import { BidKeys } from './BidKeys'
import { Fuse } from './Fuse'
import { PaperEdge } from './PaperEdge'
import { TokenRing } from './TokenRing'

interface Props {
  view: MonopolyView
  me: string
  now: number
}

/** The hammer, over the lower half of every phone: the lot, the high bid huge, the fuse that grows back with each bid, and the bidder's keys. */
export function AuctionPanel({ view, me, now }: Props) {
  const still = useReducedMotion()
  const busy = useBusy(view)
  const auction = view.auction
  // Waits for the opening's theatre once, then stays through every bid.
  const [opened, setOpened] = useState(false)
  if (!opened && !busy && auction) setOpened(true)
  const amount = auction?.high?.amount ?? 0
  useEffect(() => {
    if (amount > 0) haptic('short')
  }, [amount])
  useEffect(() => {
    sheets.close()
  }, [])
  if (!auction || !opened) return null
  const self = playerOf(view, me)
  const high = playerOf(view, auction.high?.who)
  const floor = auction.high ? Math.max(auction.min, auction.high.amount + 1) : auction.min
  const bidding = view.can.bid
  const leading = auction.high?.who === me
  return (
    <m.section
      aria-label="المزاد"
      initial={still ? false : { y: '100%' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      className="fixed inset-x-0 bottom-0 z-45 mx-auto flex max-w-md flex-col"
    >
      <PaperEdge />
      <div className="paper-face -mt-px flex items-center gap-2.5 px-3 pb-2">
        <AuctionLot lot={auction.lot} />
        <div className="flex min-w-0 flex-1 flex-col items-center">
          {auction.high ? (
            <m.div
              key={auction.high.amount}
              initial={still ? false : { scale: 2.6, rotate: -7, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 620, damping: 20 }}
              className="flex items-center gap-2"
            >
              <TokenRing token={high?.token ?? null} className="size-11" live />
              <span dir="ltr" className={cn('font-decree leading-none text-crimson', auction.high.amount >= 1000 ? 'text-40' : 'text-64')}>
                {auction.high.amount}
              </span>
            </m.div>
          ) : (
            <p className="flex items-center gap-2 font-decree text-28 leading-tight">
              <Gavel className="size-10" />
              {`يبدي من ${String(auction.min)}`}
            </p>
          )}
          <p className="truncate font-deed text-14 font-bold text-paper-soft">
            {auction.high ? (leading ? 'إنت الأعلى!' : `${high?.name ?? ''} الأعلى`) : 'منو يفتتح؟'}
          </p>
        </div>
      </div>
      <div className="palace-ground flex flex-col gap-2 border-t-2 border-gold-deep px-2.5 pt-2 pb-safe-3">
        <Fuse until={auction.until} now={now} />
        <ul aria-label="المزايدين" className="flex items-center gap-1 overflow-x-auto">
          {view.players.filter((p) => auction.bidders.includes(p.id)).map((p) => {
            const passed = auction.passed.includes(p.id)
            return (
              <li key={p.id} className={cn('relative shrink-0', passed && 'opacity-40')}>
                <TokenRing token={p.token} dim={passed} className={cn('size-8 border-2', p.id === auction.high?.who && 'ring-2 ring-gold-lit')} />
              </li>
            )
          })}
          {self && !self.out && (
            <li className="ms-auto shrink-0">
              <Button
                variant="outline"
                size="sm"
                className="h-9 px-2 text-12"
                onClick={() => {
                  sheets.open({ kind: 'portfolio' })
                }}
              >
                <Folder />
                أدبّر فلوس
              </Button>
            </li>
          )}
        </ul>
        {bidding && self ? (
          <BidKeys high={amount} floor={floor} cash={self.cash} />
        ) : (
          <p className="py-2 text-center font-deed text-16 font-bold text-ink-soft">{leading ? 'إنت الأعلى، خلّيهم يحترگون' : auction.passed.includes(me) ? 'طلعت من المزاد: تفرّج عليهم' : 'تفرّج: منو يكسر الثاني؟'}</p>
        )}
      </div>
    </m.section>
  )
}
