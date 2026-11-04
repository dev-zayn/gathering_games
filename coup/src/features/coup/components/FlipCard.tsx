import type { ReactNode } from 'react'
import { m } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Props {
  /** The face showing now; the card turns over when it changes. */
  up: boolean
  /** The side it is first drawn with: a card dealt arrives face down, then turns. */
  from?: boolean
  face: ReactNode
  back: ReactNode
  delay?: number
  className?: string
}

/**
 * A court card that turns over in depth: the face and the back are two
 * sides of one card, so a reveal is a real flip, not a swap. The size is
 * the face's: the back is laid exactly over it.
 */
export function FlipCard({ up, from = up, face, back, delay = 0, className }: Props) {
  return (
    <div className={cn('perspective-card', className)}>
      <m.div
        className="relative grid preserve-3d"
        initial={{ rotateY: from ? 0 : 180 }}
        animate={{ rotateY: up ? 0 : 180 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="col-start-1 row-start-1 backface-hidden">{face}</div>
        <div className="col-start-1 row-start-1 rotate-y-180 backface-hidden">{back}</div>
      </m.div>
    </div>
  )
}
