import type { ReactNode } from 'react'
import { m, useReducedMotion } from 'framer-motion'

export interface Point {
  x: number
  y: number
}

interface Props {
  from: Point
  to: Point
  /** Real ms (the run's speed already in). */
  ms: number
  /** How high the arc rises over the straight line. */
  lift?: number
  size: number
  /** Turns, in degrees, by the landing. */
  turn?: number
  /** Points the thing along its way (a finger at its seat). */
  aim?: boolean
  children: ReactNode
}

/** Something thrown across the room on an arc: a card dealt, a finger pointed, a question asked. */
export function Flyer({ from, to, ms, lift = 70, size, turn = 0, aim = false, children }: Props) {
  const still = useReducedMotion()
  const mid = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - lift }
  const angle = aim ? (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI + 90 : 0
  return (
    <m.div
      className="fixed top-0 left-0"
      style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
      initial={{ x: still ? to.x : from.x, y: still ? to.y : from.y, opacity: 0, scale: 0.5, rotate: angle }}
      animate={
        still
          ? { opacity: 1, scale: 1 }
          : { x: [from.x, mid.x, to.x], y: [from.y, mid.y, to.y], opacity: [0, 1, 1], scale: [0.5, 1.15, 1], rotate: angle + turn }
      }
      transition={{ duration: ms / 1000, ease: 'easeInOut', times: [0, 0.5, 1] }}
    >
      {children}
    </m.div>
  )
}
