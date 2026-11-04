import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'

const QUICK = [1, 10, 50, 100] as const
const STEP = 5

interface Props {
  /** The current high bid; 0: none yet. */
  high: number
  /** The least the next bid may be. */
  floor: number
  cash: number
}

/** The bidder's keys: quick raises over the high bid, a stepper for any sum, and out. Never above their cash, never below the floor. */
export function BidKeys({ high, floor, cash }: Props) {
  const [wish, setWish] = useState(floor)
  const amount = Math.min(cash, Math.max(wish, floor))
  const bid = (n: number) => {
    realtime.act({ type: 'bid', amount: n })
  }
  return (
    <div className="flex flex-col gap-1.5">
      <div dir="ltr" className="grid grid-cols-4 gap-1.5">
        {QUICK.map((q) => {
          const next = Math.max(floor, high + q)
          return (
            <Button
              key={q}
              disabled={next > cash}
              className="h-12 min-w-0 px-0 font-decree text-20 font-normal"
              onClick={() => {
                bid(next)
              }}
            >
              {`+${String(q)}`}
            </Button>
          )
        })}
      </div>
      <div className="flex items-center gap-1.5">
        <div dir="ltr" className="flex min-w-0 flex-1 items-center justify-between rounded-button border border-hairline-strong bg-velvet-deep p-0.5">
          <Button variant="outline" size="icon" aria-label="نقّص" className="size-10 rounded-control" disabled={amount <= floor} onClick={() => { setWish(amount - STEP) }}>
            <Minus />
          </Button>
          <span className="font-decree text-22 leading-none text-gold-lit">{amount}</span>
          <Button variant="outline" size="icon" aria-label="زيّد" className="size-10 rounded-control" disabled={amount >= cash} onClick={() => { setWish(amount + STEP) }}>
            <Plus />
          </Button>
        </div>
        <Button
          disabled={amount < floor || amount > cash}
          className="h-11 px-3 font-decree text-18 font-normal"
          onClick={() => {
            bid(amount)
          }}
        >
          زايد
        </Button>
        <Button
          variant="crimson"
          className="h-11 px-2.5 font-decree text-15 font-normal"
          onClick={() => {
            realtime.act({ type: 'bidPass' })
          }}
        >
          ما أريد
        </Button>
      </div>
    </div>
  )
}
