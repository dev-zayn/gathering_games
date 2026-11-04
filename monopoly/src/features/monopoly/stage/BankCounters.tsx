import { Coin, Hotel, House } from '@/features/monopoly/art/props'
import { useShown } from './shown-store'

/** What the bank has left: houses, hotels, and the garage's pot. */
export function BankCounters() {
  const { houses, hotels, pot } = useShown()
  return (
    <div dir="ltr" className="st-counters">
      <p className="st-counter font-decree text-18">
        <House className="st-counter-art" />
        {houses}
      </p>
      <p className="st-counter font-decree text-18">
        <Hotel className="st-counter-art" />
        {hotels}
      </p>
      <p className="st-counter font-decree text-18">
        <Coin className="st-counter-art" />
        {pot}
      </p>
    </div>
  )
}
