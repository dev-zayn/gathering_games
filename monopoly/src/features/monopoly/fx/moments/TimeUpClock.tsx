import { WORDS } from '../data/words'
import { deg, place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { Poster } from './Poster'
import { Veil } from './Veil'

/** The hands spin to twelve on a big wall clock, and it strikes. */
export function TimeUpClock({ ms }: { ms: number }) {
  const { w, h } = screenSize()
  const cx = w / 2
  const cy = h * 0.34
  const hand = (from: number, turns: number): Keyframe[] => [
    { offset: 0, transform: `rotate(${deg(from - turns)})` },
    { offset: 0.42, transform: 'rotate(10deg)' },
    { offset: 0.5, transform: 'rotate(-4deg)' },
    { offset: 0.56, transform: 'rotate(0deg)' },
    { offset: 1, transform: 'rotate(0deg)' },
  ]
  return (
    <>
      <Veil ms={ms} peak={0.8} />
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(cx, cy - 40, 0, 0.7) },
          { offset: 0.14, opacity: 1, transform: place(cx, cy, 0, 1.05) },
          { offset: 0.22, opacity: 1, transform: place(cx, cy, 0, 1) },
          { offset: 0.56, opacity: 1, transform: place(cx, cy, -5, 1) },
          { offset: 0.66, opacity: 1, transform: place(cx, cy, 5, 1.04) },
          { offset: 0.76, opacity: 1, transform: place(cx, cy, -3, 1) },
          { offset: 0.92, opacity: 1, transform: place(cx, cy, 0, 1) },
          { offset: 1, opacity: 0, transform: place(cx, cy, 0, 1) },
        ]}
        ms={ms}
        rest={2}
        className="absolute start-0 top-0 size-44"
      >
        <div className="paper-face absolute inset-0 rounded-full border-8 border-gold-deep shadow-court" />
        {[0, 90, 180, 270].map((r) => (
          <span key={r} className="absolute inset-3 flex justify-center" style={{ transform: `rotate(${String(r)}deg)` }}>
            <span className="h-4 w-1.5 rounded-full bg-paper-ink" />
          </span>
        ))}
        <Act kf={hand(0, 1080)} ms={ms} rest={3} ease="ease-out" className="absolute inset-0">
          <span className="absolute start-1/2 top-5 -ms-1 h-17 w-2 rounded-full bg-crimson" />
        </Act>
        <Act kf={hand(0, 360)} ms={ms} rest={3} ease="ease-out" className="absolute inset-0">
          <span className="absolute start-1/2 top-9 -ms-1.5 h-13 w-3 rounded-full bg-paper-ink" />
        </Act>
        <span className="absolute start-1/2 top-1/2 -ms-2 -mt-2 size-4 rounded-full bg-gold" />
      </Act>
      <Poster x={cx} y={cy + 140} ms={ms - ms * 0.3} delay={ms * 0.3} size="text-48">
        {WORDS.timeUp}
      </Poster>
    </>
  )
}
