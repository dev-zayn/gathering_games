import { Banknote, Hammer, Lock, LockOpen } from 'lucide-react'
import { HOTEL_LEVEL, deedAt, mortgageOf, streetAt, unmortgageOf } from '@shared/data/board'
import type { MonopolyView, OwnedTile } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { Amount } from '../hud/Amount'

/** Why nothing can be built here, if it's worth saying. */
function buildNote(view: MonopolyView, own: OwnedTile): string | null {
  if (!streetAt(own.tile) || own.mortgaged || own.level >= HOTEL_LEVEL) return null
  if (view.can.build.includes(own.tile)) return null
  return 'حتى تبني: لازم المجموعة كلها إلك، ما بيها مرهون، والبناء متساوي بين شوارعها.'
}

/** A deed's own keys on this phone, each saying its price, from what `view.can` allows. */
export function DeedKeys({ view, own }: { view: MonopolyView; own: OwnedTile }) {
  const { can } = view
  const tile = own.tile
  const deed = deedAt(tile)
  const street = streetAt(tile)
  if (!deed) return null
  const canBuild = can.build.includes(tile)
  const canSell = can.sell.includes(tile)
  const canMortgage = can.mortgage.includes(tile)
  const canLift = can.unmortgage.includes(tile)
  const note = buildNote(view, own)
  return (
    <div className="flex flex-col gap-2">
      {canBuild && street && (
        <Button
          size="lg"
          className="w-full font-decree text-18"
          onClick={() => {
            realtime.act({ type: 'build', tile })
          }}
        >
          <Hammer />
          {own.level === HOTEL_LEVEL - 1 ? 'ابني فندق' : 'ابني بيت'}
          <Amount value={street.build} />
        </Button>
      )}
      <div className="flex gap-2">
        {canSell && street && (
          <Button
            variant="outline"
            size="lg"
            className="min-w-0 flex-1 px-2 text-14"
            onClick={() => {
              realtime.act({ type: 'sell', tile })
            }}
          >
            <Banknote />
            بيع بناية
            <Amount value={street.build / 2} className="text-gold-lit" />
          </Button>
        )}
        {canMortgage && (
          <Button
            variant="outline"
            size="lg"
            className="min-w-0 flex-1 px-2 text-14"
            onClick={() => {
              realtime.act({ type: 'mortgage', tile })
            }}
          >
            <Lock />
            ارهن
            <Amount value={mortgageOf(deed)} className="text-gold-lit" />
          </Button>
        )}
        {canLift && (
          <Button
            size="lg"
            className="min-w-0 flex-1 px-2 text-14"
            onClick={() => {
              realtime.act({ type: 'unmortgage', tile })
            }}
          >
            <LockOpen />
            فك الرهن
            <Amount value={unmortgageOf(deed)} />
          </Button>
        )}
      </div>
      {note && <p className="text-center text-12 leading-snug text-ink-soft">{note}</p>}
    </div>
  )
}
