import { useLayoutEffect, useRef } from 'react'
import { animate } from 'framer-motion'
import type { UnoCard } from '@shared/protocol'
import { CardFace } from '../cards/CardFace'
import { lastCardRect, rectOf } from '../fx/anchors'
import type { Origin } from '../fx/use-play-origin'
import { tiltOf } from '../lib/cards'

function fromRect(origin: Origin): DOMRect | null {
  if (origin.from === 'seat') return rectOf(`seat:${origin.seat}`)
  return origin.from === 'you' ? lastCardRect(origin.card) : rectOf('deck')
}

/** The pile's top card, flying in from wherever it was played (your hand, a seat, the deck) as it lands. */
export function TopCard({ card, origin }: { card: UnoCard; origin: Origin | null }) {
  const ref = useRef<HTMLDivElement>(null)
  const from = useRef(origin)

  useLayoutEffect(() => {
    const el = ref.current
    const start = from.current ? fromRect(from.current) : null
    if (!el || !start) return
    const to = el.getBoundingClientRect()
    const dx = start.left + start.width / 2 - (to.left + to.width / 2)
    const dy = start.top + start.height / 2 - (to.top + to.height / 2)
    // The flight is drawn inside the card's tilt: turn the way back into it.
    const t = (-tiltOf(card.id) * Math.PI) / 180
    const x = dx * Math.cos(t) - dy * Math.sin(t)
    const y = dx * Math.sin(t) + dy * Math.cos(t)
    void animate(
      el,
      { x: [x, 0], y: [y, 0], scale: [Math.max(0.35, start.width / to.width), 1.12, 1], rotate: [-30, 0] },
      { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    )
  }, [card.id])

  return (
    <div className="absolute inset-0" style={{ rotate: `${String(tiltOf(card.id))}deg` }}>
      <div ref={ref}>
        <CardFace card={card} className="w-full shadow-card" />
      </div>
    </div>
  )
}
