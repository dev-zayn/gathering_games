import { arc } from '../lib/frames'
import type { Flight } from '../lib/flight-plan'
import { Act } from './Act'
import { FlightArt } from './FlightArt'

/** Things thrown across the table on arcs, staggered, each on its own compositor track. */
export function Flights({ items }: { items: readonly Flight[] }) {
  return (
    <>
      {items.map((f, i) => (
        <Act key={`f${String(i)}`} kf={arc({ from: f.from, to: f.to, lift: f.lift, spin: f.spin, s0: f.s0, s1: f.s1, via: f.via })} ms={f.ms} delay={f.delay} className="absolute start-0 top-0">
          <FlightArt art={f.art} amount={f.amount} tile={f.tile} />
        </Act>
      ))}
    </>
  )
}
