import { m, useReducedMotion } from 'framer-motion'
import { Folder, Gavel as GavelIcon } from 'lucide-react'
import { deedAt } from '@shared/data/board'
import type { MonopolyView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { DeedCard } from '@/features/monopoly/docs'
import { realtime } from '@/lib/realtime/connection'
import { sheets } from '../sheets/sheets-store'
import { Amount } from './Amount'
import { Seconds } from './Seconds'

/** Landed on a free deed: the card rises from the dock, the tile still in sight above it. Buy it, or send it to the hammer. */
export function OfferCard({ view, tile, now }: { view: MonopolyView; tile: number; now: number }) {
  const still = useReducedMotion()
  const deed = deedAt(tile)
  if (!deed) return null
  const { can } = view
  const short = !can.buy && can.decline
  return (
    <m.div
      initial={still ? false : { y: 160, rotate: -4, opacity: 0 }}
      animate={{ y: 0, rotate: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="flex w-full flex-col items-center gap-2"
    >
      <div className="relative">
        <DeedCard tile={tile} live className="w-40 [@media(min-height:780px)]:w-52" />
        <span className="absolute -start-3 -top-2 grid size-9 place-items-center rounded-full border-2 border-gold-deep bg-velvet-deep shadow-key">
          <Seconds until={view.until} now={now} className="text-16 leading-none" />
        </span>
      </div>
      {short && (
        <div className="flex w-full items-center gap-2 rounded-button bg-crimson-deep px-3 py-1.5 shadow-key">
          <p className="min-w-0 flex-1 text-12 leading-snug font-semibold text-paper-lit">ما عندك كفاية: بيع أو ارهن</p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              sheets.open({ kind: 'portfolio' })
            }}
          >
            <Folder />
            أملاكي
          </Button>
        </div>
      )}
      <div className="flex w-full gap-2">
        <Button
          size="lg"
          variant="crimson"
          disabled={!can.decline}
          className="flex-2 px-2"
          onClick={() => {
            realtime.act({ type: 'decline' })
          }}
        >
          <GavelIcon />
          للمزاد
        </Button>
        <Button
          size="lg"
          disabled={!can.buy}
          className="flex-3 px-2 font-decree text-18"
          onClick={() => {
            realtime.act({ type: 'buy' })
          }}
        >
          اشتريها بـ
          <Amount value={deed.price} />
        </Button>
      </div>
    </m.div>
  )
}
