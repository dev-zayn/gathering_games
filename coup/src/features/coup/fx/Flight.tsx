import { m } from 'framer-motion'
import { Coin } from '@/components/art/Coin'
import { CardBack } from '../components/CardBack'
import type { Box } from './plan'

interface Props {
  what: 'coin' | 'card'
  from: Box
  to: Box
  delay: number
  onDone: () => void
}

const centre = (b: Box, size: number) => ({ x: b.x + b.w / 2 - size / 2, y: b.y + b.h / 2 - size / 2 })

/** A coin or a card thrown from one place on the table to another, on an arc, turning as it goes. */
export function Flight({ what, from, to, delay, onDone }: Props) {
  const size = what === 'coin' ? 22 : 28
  const a = centre(from, size)
  const b = centre(to, size)
  // The arc's top: above the higher of the two ends.
  const peak = Math.min(a.y, b.y) - 46
  return (
    <m.div
      className="absolute top-0 start-0"
      initial={{ x: a.x, y: a.y, opacity: 0, scale: 0.6, rotate: 0 }}
      animate={{
        x: [a.x, (a.x + b.x) / 2, b.x],
        y: [a.y, peak, b.y],
        opacity: [0, 1, 1, 0],
        scale: [0.6, 1.15, 0.85],
        rotate: what === 'coin' ? [0, 200, 360] : [-10, 8, 0],
      }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: 'easeInOut', times: [0, 0.5, 1], opacity: { duration: 0.7, delay: delay / 1000, times: [0, 0.12, 0.85, 1] } }}
      onAnimationComplete={onDone}
    >
      {what === 'coin' ? <Coin className="size-5.5" /> : <CardBack size="sm" />}
    </m.div>
  )
}
