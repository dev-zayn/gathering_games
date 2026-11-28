import { useLayoutEffect, useRef } from 'react'
import { animate } from 'framer-motion'
import { cardName } from '@shared/data/deck'
import type { UnoCard } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { CardFace } from '../cards/CardFace'
import { rectOf } from '../fx/anchors'

interface Props {
  card: UnoCard
  x: number
  y: number
  w: number
  z: number
  /** It may go down now: it stands up and takes a tap. */
  fits: boolean
  /** The wild waiting for its colour. */
  picked: boolean
  /** Your move, and it does not fit. */
  dim: boolean
  /** Flies in from the deck as it mounts, after `delay` ms. */
  arrives: boolean
  delay: number
  onPick: (card: UnoCard) => void
  register: (id: number, el: HTMLElement | null) => void
}

/** One card in your hand, at its place in the fan. */
export function HandCard({ card, x, y, w, z, fits, picked, dim, arrives, delay, onPick, register }: Props) {
  const ref = useRef<HTMLButtonElement>(null)
  const entry = useRef({ arrives, delay })

  useLayoutEffect(() => {
    const el = ref.current
    const deck = rectOf('deck')
    if (!el || !deck || !entry.current.arrives) return
    const to = el.getBoundingClientRect()
    const from = { x: deck.left - to.left, y: deck.top - to.top, s: deck.width / to.width }
    el.style.opacity = '0'
    void animate(
      el,
      { x: [from.x, 0], y: [from.y, 0], scale: [from.s, 1], rotate: [-14, 0], opacity: [1, 1] },
      { duration: 0.42, delay: entry.current.delay / 1000, ease: [0.22, 1, 0.36, 1] },
    )
  }, [])

  return (
    <div className="absolute top-0 left-0 transition-transform duration-300 ease-out-soft" style={{ width: w, zIndex: z, transform: `translate(${String(x)}px, ${String(y)}px)` }}>
      <button
        ref={(el) => {
          ref.current = el
          register(card.id, el)
        }}
        type="button"
        aria-label={fits ? `العب ${cardName(card)}` : cardName(card)}
        disabled={!fits}
        onClick={() => {
          onPick(card)
        }}
        className={cn(
          'block w-full touch-manipulation rounded-card transition-[translate,opacity] duration-200 outline-none focus-visible:ring-3 focus-visible:ring-gold disabled:cursor-default',
          fits && '-translate-y-3',
          picked && '-translate-y-6',
          dim && 'opacity-55',
        )}
      >
        <CardFace card={card} label={false} className={cn('w-full shadow-card', (fits || picked) && 'drop-shadow-sm')} />
      </button>
    </div>
  )
}
