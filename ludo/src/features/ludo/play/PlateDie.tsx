import { m, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Die } from '../art'
import { useTumble } from '../fx/die-store'

/** A seat's die on its plate: tumbling while thrown, then its last roll; faded once the turn has passed on. */
export function PlateDie({ seat, value, onTurn }: { seat: number; value: number | null; onTurn: boolean }) {
  const tumble = useTumble()
  const still = useReducedMotion()
  const rolling = tumble?.seat === seat
  return (
    <m.span
      className={cn('block size-9 shrink-0', !onTurn && !rolling && 'opacity-45')}
      animate={rolling && !still ? { rotate: [0, -24, 18, -10, 0], scale: [1, 1.18, 1.08, 1.12, 1] } : { rotate: 0, scale: 1 }}
      transition={rolling ? { duration: 0.5, repeat: Infinity } : { type: 'spring', stiffness: 500, damping: 18 }}
    >
      <Die value={rolling ? tumble.face : value} className="size-full" />
    </m.span>
  )
}
