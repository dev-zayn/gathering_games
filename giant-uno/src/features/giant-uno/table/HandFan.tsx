import { useLayoutEffect, useRef } from 'react'
import type { UnoCard, UnoView } from '@shared/protocol'
import { keepCardRects } from '../fx/anchors'
import { useArrivals } from '../hooks/use-arrivals'
import { useWidth } from '../hooks/use-width'
import { fanLayout } from '../lib/fan-layout'
import { sortHand } from '../lib/cards'
import { HandCard } from './HandCard'

interface Props {
  view: UnoView
  /** Your move: the cards that do not fit dim. */
  yours: boolean
  /** The wild waiting for its colour. */
  picked: number | null
  onPick: (card: UnoCard) => void
}

/**
 * Your hand fanned across the bottom, sorted by colour: overlapping, in rows
 * when it grows, every card's corner showing. The ones that fit stand up.
 */
export function HandFan({ view, yours, picked, onPick }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const width = useWidth(box)
  const els = useRef(new Map<number, HTMLElement>())
  const arrivals = useArrivals(view)
  const hand = sortHand(view.hand)
  // A tall phone holds its cards bigger: the table leaves room for them.
  const layout = fanLayout(hand.length, width, window.innerHeight > 760)

  // Every card's place, kept for the flight to the pile once it is played.
  useLayoutEffect(() => {
    keepCardRects(els.current)
  })

  const register = (id: number, el: HTMLElement | null) => {
    if (el) els.current.set(id, el)
    else els.current.delete(id)
  }

  return (
    <section aria-label={`ورقك: ${String(hand.length)}`} className="relative w-full pt-6 short:pt-4" dir="ltr">
      <div ref={box} className="relative w-full" style={{ height: layout.height }}>
        {width > 0 &&
          hand.map((card, i) => {
            const at = layout.at[i] ?? { x: 0, y: 0 }
            const fits = view.playable.includes(card.id)
            const order = arrivals.ids.indexOf(card.id)
            return (
              <HandCard
                key={card.id}
                card={card}
                x={at.x}
                y={at.y}
                w={layout.w}
                z={i + 1}
                fits={fits}
                picked={picked === card.id}
                dim={yours && !fits}
                arrives={order >= 0}
                delay={arrivals.dealing ? order * 70 : order * 120}
                onPick={onPick}
                register={register}
              />
            )
          })}
      </div>
    </section>
  )
}
