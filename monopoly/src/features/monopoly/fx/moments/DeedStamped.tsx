import { RubberStamp } from '@/features/monopoly/art/props'
import { DeedCard } from '@/features/monopoly/docs/DeedCard'
import { WORDS } from '../data/words'
import { deg, place, px } from '../lib/css'
import type { Point } from '../lib/places'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { InkSplat } from './InkSplat'
import { StampMark } from './StampMark'

interface Props {
  tile: number
  from: Point
  to: Point
  /** Reaches the middle, ms. */
  arrive: number
  /** The rubber hits, ms. */
  hit: number
  /** Leaves for the purse, ms. */
  leave: number
  ms: number
}

/** The whole purchase: the deed flies up off its space, turns to you in 3D, the rubber comes down «طابو» in red, and it shrinks off into the owner's purse. */
export function DeedStamped({ tile, from, to, arrive, hit, leave, ms }: Props) {
  const { w, h } = screenSize()
  const mid = { x: w / 2, y: h * 0.42 }
  const at = (t: number) => t / ms
  const flip = (r: number, s = 1) => `rotateY(${deg(r)}) scale(${String(s)})`
  return (
    <>
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(from.x, from.y, 0, 0.16) },
          { offset: 0.04, opacity: 1, transform: place(from.x, from.y - 8, 0, 0.2) },
          { offset: at(arrive), opacity: 1, transform: place(mid.x, mid.y, -2, 1.04) },
          { offset: at(arrive) + 0.05, opacity: 1, transform: place(mid.x, mid.y, -2, 1) },
          { offset: at(hit) - 0.03, opacity: 1, transform: place(mid.x, mid.y - 4, -2, 1.02) },
          { offset: at(hit), opacity: 1, transform: place(mid.x, mid.y + 7, -2, 0.95) },
          { offset: at(hit) + 0.05, opacity: 1, transform: place(mid.x, mid.y, -2, 1) },
          { offset: at(leave), opacity: 1, transform: place(mid.x, mid.y - 8, -2, 1.05) },
          { offset: 1, opacity: 0.4, transform: place(to.x, to.y, 12, 0.1) },
        ]}
        ms={ms}
        rest={3}
        className="absolute start-0 top-0 w-52"
        style={{ perspective: px(700) }}
      >
        <Act
          kf={[
            { offset: 0, transform: flip(-210) },
            { offset: at(arrive), transform: flip(14) },
            { offset: at(arrive) + 0.06, transform: flip(-5) },
            { offset: at(arrive) + 0.12, transform: flip(0) },
            { offset: 1, transform: flip(0) },
          ]}
          ms={ms}
          rest={3}
          className="preserve-3d relative"
        >
          <div className="backface-hidden">
            <DeedCard tile={tile} className="w-full" />
          </div>
          <div className="backface-hidden paper-face absolute inset-0 flex items-center justify-center rounded-card border-2 border-gold-deep" style={{ transform: 'rotateY(180deg)' }}>
            <span className="font-deed text-32 font-bold text-paper-soft">{WORDS.tabu}</span>
          </div>
        </Act>
        <div className="absolute inset-x-0 top-1/2 flex justify-center">
          <StampMark text={WORDS.tabu} delay={hit - 40} ms={40} tilt={-12} size="text-48" />
          <InkSplat delay={hit} className="absolute -inset-x-2 -inset-y-12" />
        </div>
      </Act>
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(mid.x + 30, mid.y - 230, 12, 1.3) },
          { offset: at(hit) * 0.55, opacity: 1, transform: place(mid.x + 26, mid.y - 170, 16, 1.1) },
          { offset: at(hit) - 0.05, opacity: 1, transform: place(mid.x + 26, mid.y - 190, 18, 1.12) },
          { offset: at(hit), opacity: 1, transform: place(mid.x + 10, mid.y - 30, 2, 0.94) },
          { offset: at(hit) + 0.04, opacity: 1, transform: place(mid.x + 10, mid.y - 26, 2, 1) },
          { offset: at(hit) + 0.14, opacity: 1, transform: place(mid.x + 30, mid.y - 160, 14, 1.06) },
          { offset: Math.min(0.999, at(hit) + 0.24), opacity: 0, transform: place(mid.x + 60, mid.y - h * 0.35, 20, 1.2) },
          { offset: 1, opacity: 0, transform: place(mid.x + 60, mid.y - h * 0.35, 20, 1.2) },
        ]}
        ms={ms}
        rest={3}
        className="absolute start-0 top-0 w-36"
      >
        <RubberStamp className="w-full" />
      </Act>
    </>
  )
}
