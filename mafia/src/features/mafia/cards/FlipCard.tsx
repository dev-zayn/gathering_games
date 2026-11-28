import { m, useReducedMotion } from 'framer-motion'
import type { Role } from '@shared/data/mafia-roles'
import { cn } from '@/lib/utils'
import { CardBack } from '../art/CardBack'
import { RoleCard } from './RoleCard'

interface Props {
  role: Role
  faceUp: boolean
  size?: 'lg' | 'md' | 'sm'
  className?: string
}

/** A role card that turns over: the back the table sees, the face only its holder does. */
export function FlipCard({ role, faceUp, size = 'lg', className }: Props) {
  const still = useReducedMotion()
  return (
    <div className={cn('perspective-distant', className)}>
      <m.div
        initial={false}
        animate={{ rotateY: faceUp ? 0 : 180 }}
        transition={still ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 22 }}
        className="relative transform-3d"
      >
        <div className="backface-hidden">
          <RoleCard role={role} size={size} className="shadow-paper" />
        </div>
        <div className="absolute inset-0 rotate-y-180 backface-hidden">
          <CardBack className="size-full drop-shadow-lg" />
        </div>
      </m.div>
    </div>
  )
}
