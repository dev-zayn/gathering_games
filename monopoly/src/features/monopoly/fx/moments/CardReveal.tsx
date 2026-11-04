import { CardBack } from '@/features/monopoly/docs/CardBack'
import { GameCard } from '@/features/monopoly/docs/GameCard'
import { DECKS, type DeckId } from '@shared/data/cards'
import { deg, place, px } from '../lib/css'
import type { Point } from '../lib/places'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { Veil } from './Veil'

interface Props {
  deck: DeckId
  card: number
  from: Point
  /** Lifted off the stack, ms. */
  lifted: number
  /** At the middle, ms. */
  arrive: number
  /** Face up, ms. */
  flipped: number
  /** Starts back under its deck, ms. */
  leave: number
  ms: number
}

/** A card off the stack: lifts, flies to the middle, flips in 3D with its art moving, is read, slides back under its deck. */
export function CardReveal({ deck, card, from, lifted, arrive, flipped, leave, ms }: Props) {
  const { w, h } = screenSize()
  const mid = { x: w / 2, y: h * 0.46 }
  const at = (t: number) => t / ms
  const face0 = DECKS[deck][card]
  const face = (r: number, tiltX = 0) => `rotateY(${deg(r)}) rotateX(${deg(tiltX)})`
  return (
    <>
      <Veil ms={ms} peak={0.74} />
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(from.x, from.y, 0, 0.26) },
          { offset: 0.02, opacity: 1, transform: place(from.x, from.y, 0, 0.26) },
          { offset: at(lifted), opacity: 1, transform: place(from.x, from.y - 34, -6, 0.34) },
          { offset: at(arrive), opacity: 1, transform: place(mid.x, mid.y, 2, 1.02) },
          { offset: at(flipped), opacity: 1, transform: place(mid.x, mid.y, 0, 1.08) },
          { offset: at(flipped) + 0.05, opacity: 1, transform: place(mid.x, mid.y, 0, 1) },
          { offset: at(leave) - 0.01, opacity: 1, transform: place(mid.x, mid.y, 0, 1) },
          { offset: at(leave) + 0.05, opacity: 1, transform: place(mid.x, mid.y - 16, -3, 1.02) },
          { offset: 0.98, opacity: 1, transform: place(from.x, from.y + 6, 4, 0.26) },
          { offset: 1, opacity: 0, transform: place(from.x, from.y + 10, 4, 0.24) },
        ]}
        ms={ms}
        rest={5}
        className="absolute start-0 top-0 w-64"
        style={{ perspective: px(800) }}
      >
        <Act
          kf={[
            { offset: 0, transform: face(180) },
            { offset: at(arrive), transform: face(180, -6) },
            { offset: at(flipped), transform: face(-10) },
            { offset: at(flipped) + 0.04, transform: face(4) },
            { offset: at(flipped) + 0.08, transform: face(0) },
            { offset: 1, transform: face(0) },
          ]}
          ms={ms}
          rest={4}
          className="preserve-3d relative"
        >
          <div className="backface-hidden">
            {face0 && <GameCard deck={deck} card={face0} live className="w-full" />}
          </div>
          <div className="backface-hidden absolute inset-0" style={{ transform: 'rotateY(180deg)' }}>
            <CardBack deck={deck} className="w-full" />
          </div>
        </Act>
      </Act>
    </>
  )
}
