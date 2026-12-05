import { useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { COLOUR_NAMES, SIZE } from '@shared/ludo'
import { cn } from '@/lib/utils'
import { Pawn } from '../art'
import type { Token as TokenAt } from './layout'

interface Props {
  token: TokenAt
  /** The pawn this one moves when tapped (its choice), or null: not now. */
  pick: number | null
  onPick: (pawn: number) => void
}

const pct = (v: number) => `${(v * 100).toFixed(3)}%`

/**
 * One pawn on the board. A step of a square or so is a hop; further (out of the yard,
 * captured back to it) is a glide. A pawn this phone may move now lifts and pulses, and
 * is a key.
 */
export function Token({ token, pick, onPick }: Props) {
  const still = useReducedMotion()
  // How far the last step was, in squares: kept from the render the pawn moved in.
  const [at, setAt] = useState({ x: token.x, y: token.y, far: 0 })
  if (at.x !== token.x || at.y !== token.y) setAt({ x: token.x, y: token.y, far: Math.hypot(token.x - at.x, token.y - at.y) * SIZE })
  const far = at.far
  const hop = far > 0.01 && far < 1.6
  const size = pct(token.scale / SIZE)
  const body = (
    <m.span
      key={token.progress}
      className="absolute top-[-62%] left-[-12.5%] block size-[125%]"
      initial={hop && !still ? { y: '0%' } : false}
      animate={hop && !still ? { y: ['0%', '-28%', '0%'] } : { y: '0%' }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
    >
      <Pawn colour={token.colour} className={cn('size-full transition-transform duration-200', pick !== null && '-translate-y-[10%]')} />
    </m.span>
  )
  return (
    <m.div
      className="absolute"
      style={{ width: size, height: size, translateX: '-50%', translateY: '-50%', zIndex: Math.round(token.y * 1000) + (pick !== null ? 2000 : 0) }}
      initial={false}
      animate={{ left: pct(token.x), top: pct(token.y) }}
      transition={still ? { duration: 0 } : far >= 1.6 ? { duration: 0.5, ease: [0.3, 0.7, 0.4, 1] } : { duration: 0.15, ease: 'easeOut' }}
    >
      {pick !== null && (
        <>
          <span aria-hidden className="absolute inset-[4%] animate-breathe rounded-full border-3 border-paper-lit bg-paper-lit/30 shadow-[0_0_0_2px_rgb(42_29_20/0.7)]" />
          <span aria-hidden className="absolute inset-[4%] animate-ping rounded-full border-2 border-paper-lit" />
        </>
      )}
      {pick !== null ? (
        <button
          type="button"
          aria-label={`حرّك حجر ${COLOUR_NAMES[token.colour]}`}
          onClick={() => {
            onPick(pick)
          }}
          className="absolute inset-[-30%] cursor-pointer rounded-full outline-none focus-visible:ring-3 focus-visible:ring-paper-lit"
        >
          <span className="absolute inset-[23%]">{body}</span>
        </button>
      ) : (
        body
      )}
    </m.div>
  )
}
