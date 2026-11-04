import { Banknote, Coin } from '@/features/monopoly/art/props'
import { fall } from '../lib/frames'
import type { Drop } from '../lib/flight-plan'
import { Act } from './Act'

interface Props {
  drops: readonly Drop[]
  top: number
  bottom: number
}

/** Coins and notes coming down, swaying. */
export function Rain({ drops, top, bottom }: Props) {
  return (
    <>
      {drops.map((d, i) => (
        <Act key={`r${String(i)}`} kf={fall(d.x, d.sway, d.spin, top, bottom)} ms={d.ms} delay={d.delay} rest={4} className="absolute start-0 top-0">
          {d.art === 'coin' ? <Coin spin className="live size-7" /> : <Banknote amount={d.amount} className="w-20" />}
        </Act>
      ))}
    </>
  )
}
