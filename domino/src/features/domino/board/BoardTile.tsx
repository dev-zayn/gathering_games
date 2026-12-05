import { m } from 'framer-motion'
import type { Spot } from '@shared/domino'
import { Tile } from '../art'
import type { Landing } from '../fx/landing-store'
import { boxPx } from './camera'

interface Props {
  spot: Spot
  /** An open end, while this phone may play: it glows. */
  open: boolean
  /** In the air now: it flies in from its thrower's side. */
  landing: Landing | null
}

/** A tile on the table, where the chain put it; the one just thrown flies in and lands with a bounce. */
export function BoardTile({ spot, open, landing }: Props) {
  const box = boxPx(spot)
  return (
    <m.div
      className="absolute p-[1.5px]"
      style={box}
      initial={landing ? { opacity: 0, y: landing.fromBelow ? 320 : -320, rotate: landing.fromBelow ? -24 : 24, scale: 1.3 } : false}
      animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.9 }}
    >
      {open && <span className="absolute -inset-0.5 animate-breathe rounded-[7px] shadow-[0_0_0_3px_rgb(245_185_66/0.8),0_0_14px_2px_rgb(245_185_66/0.45)]" />}
      <Tile a={spot.a} b={spot.b} vertical={spot.vertical} className="relative size-full" />
    </m.div>
  )
}
