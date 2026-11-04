import { m } from 'framer-motion'
import { Coin } from '@/features/monopoly/art/props'

/** Fixed, not random: the same shower every time, and pure to render. */
const COINS = Array.from({ length: 26 }, (_, i) => {
  const a = (i * 137.5) % 100
  const b = (i * 61.8) % 1
  return {
    id: i,
    left: `${String(a)}%`,
    delay: b * 0.5,
    duration: 0.95 + ((i * 23) % 10) / 22,
    size: 26 + (i * 11) % 22,
    turn: (i % 2 ? 1 : -1) * (240 + (i * 47) % 360),
  }
})

/** The coins let loose by the stamp, falling past the paper. */
export function CoinShower() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {COINS.map((c) => (
        <m.div
          key={c.id}
          className="absolute top-0"
          style={{ left: c.left, width: c.size, height: c.size }}
          initial={{ y: '-12vh', rotate: 0 }}
          animate={{ y: '112vh', rotate: c.turn }}
          transition={{ duration: c.duration, delay: c.delay, ease: 'easeIn' }}
        >
          <Coin className="size-full" />
        </m.div>
      ))}
    </div>
  )
}
