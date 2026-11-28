import { m } from 'framer-motion'
import { CardBack } from '../cards/CardBack'
import { flightStore, useFlights } from './flights'

/** Card backs in flight over everything, each landing (and gone) where it was sent. */
export function FlightLayer() {
  const flights = useFlights()
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30">
      {flights.map((f) => {
        const w = f.from.width
        const dx = f.to.left + f.to.width / 2 - (f.from.left + w / 2)
        const dy = f.to.top + f.to.height / 2 - (f.from.top + f.from.height / 2)
        return (
          <m.div
            key={f.id}
            className="absolute"
            style={{ left: f.from.left, top: f.from.top, width: w }}
            initial={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
            animate={{ x: dx, y: dy, rotate: -18, scale: 0.4, opacity: 0.2 }}
            transition={{ duration: 0.5, delay: f.delay / 1000, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => {
              flightStore.land(f.id)
            }}
          >
            <CardBack className="w-full" />
          </m.div>
        )
      })}
    </div>
  )
}
