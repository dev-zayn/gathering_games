import type { Lot } from '@shared/protocol'
import { WORDS } from '../data/words'
import { place } from '../lib/css'
import { gavelStrike } from '../lib/gavel-strike'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { GavelBlock } from './GavelBlock'
import { GavelSwing } from './GavelSwing'
import { LotFace } from './LotFace'
import { Ring } from './Ring'
import { Veil } from './Veil'

interface Props {
  lot: Lot
  /** When each blow lands, ms. */
  blows: readonly number[]
  ms: number
}

/** «مزاد!»: a screen-wide gavel raps the table three times, the word and the lot jumping at each blow. */
export function GavelRaps({ lot, blows, ms }: Props) {
  const { w, h } = screenSize()
  const cx = w / 2
  const size = Math.min(w * 0.72, 300)
  const pin = { x: w - size * 0.05, y: h * 0.62 }
  const strike = gavelStrike(pin, size)
  const jump: Keyframe[] = [{ offset: 0, transform: 'translateY(0) scale(1)' }]
  for (const b of blows) {
    const s = b / ms
    jump.push({ offset: s, transform: 'translateY(0) scale(1)' })
    jump.push({ offset: s + 0.015, transform: 'translateY(10px) scale(1.06, 0.94)' })
    jump.push({ offset: s + 0.08, transform: 'translateY(-4px) scale(1.02)' })
    jump.push({ offset: s + 0.14, transform: 'translateY(0) scale(1)' })
  }
  jump.push({ offset: 1, transform: 'translateY(0) scale(1)' })
  const stay = (x: number, y: number, tilt: number, s0: number): Keyframe[] => [
    { offset: 0, opacity: 0, transform: place(x, y, tilt - 5, s0) },
    { offset: 0.12, opacity: 1, transform: place(x, y, tilt, 1) },
    { offset: 0.9, opacity: 1, transform: place(x, y, tilt, 1) },
    { offset: 1, opacity: 0, transform: place(x, y, tilt, 1.03) },
  ]
  return (
    <>
      <Veil ms={ms} peak={0.8} />
      <GavelBlock x={strike.x} y={strike.y + 16} ms={ms} />
      <Act kf={jump} ms={ms} rest={0} className="absolute inset-0">
        <Act kf={stay(cx, h * 0.15, -3, 0.4)} ms={ms} className="absolute start-0 top-0">
          <span dir="rtl" className="block font-decree text-64 leading-none text-gold-lit text-outline">
            {WORDS.auction}
          </span>
        </Act>
        <Act kf={stay(cx - 30, h * 0.36, 5, 0.7)} ms={ms} className="absolute start-0 top-0 w-40">
          <LotFace lot={lot} />
        </Act>
      </Act>
      {blows.map((b) => (
        <Ring key={b} x={strike.x} y={strike.y + 8} size={120} color="var(--color-gold-lit)" ms={380} delay={b} />
      ))}
      <GavelSwing pin={pin} size={size} blows={blows} ms={ms} />
    </>
  )
}
