import { m } from 'framer-motion'
import { Missile } from '../../art/fx'

interface Props {
  from: { x: number; y: number }
  to: { x: number; y: number }
  ms: number
}

/** A missile from one point to another, its nose along its way. */
export function Flight({ from, to, ms }: Props) {
  const angle = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI + 90
  return (
    <m.div
      className="absolute top-0 left-0 size-9 -translate-x-1/2 -translate-y-1/2"
      initial={{ x: from.x, y: from.y, rotate: angle, opacity: 1 }}
      animate={{ x: to.x, y: to.y, rotate: angle, opacity: [1, 1, 0.9] }}
      transition={{ duration: ms / 1000, ease: [0.4, 0, 0.9, 0.6] }}
    >
      <Missile className="size-full drop-shadow-[0_0_6px_rgb(255_138_107/0.8)]" />
    </m.div>
  )
}
