import type { Lot } from '@shared/protocol'
import { place } from '../lib/css'
import { gavelStrike } from '../lib/gavel-strike'
import { screenSize } from '../lib/places'
import { WORDS } from '../data/words'
import { Act } from './Act'
import { GavelBlock } from './GavelBlock'
import { GavelSwing } from './GavelSwing'
import { InkSplat } from './InkSplat'
import { LotFace } from './LotFace'
import { Ring } from './Ring'
import { StampMark } from './StampMark'
import { Veil } from './Veil'

interface Props {
  lot: Lot
  name: string
  amount: number
  /** When the gavel comes down, ms. */
  blow: number
  /** When the stamp lands, ms. */
  stampAt: number
  /** When the lot leaves for the purse, ms. */
  leaveAt: number
  purse: { x: number; y: number }
  ms: number
}

/** The gavel falls once; «بيعت!» is stamped with who and how much; the lot goes off to their purse. */
export function Hammered({ lot, name, amount, blow, stampAt, leaveAt, purse, ms }: Props) {
  const { w, h } = screenSize()
  const cx = w / 2 - 22
  const cy = h * 0.34
  const size = Math.min(w * 0.72, 300)
  const pin = { x: w - size * 0.05, y: h * 0.64 }
  const strike = gavelStrike(pin, size)
  const away = leaveAt / ms
  const hit = blow / ms
  return (
    <>
      <Veil ms={ms} peak={0.8} />
      <GavelBlock x={strike.x} y={strike.y + 16} ms={leaveAt} />
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(cx, cy, -8, 0.8) },
          { offset: 0.1, opacity: 1, transform: place(cx, cy, -4, 1) },
          { offset: hit, opacity: 1, transform: place(cx, cy, -4, 1) },
          { offset: hit + 0.012, opacity: 1, transform: place(cx, cy + 9, -4, 1.04) },
          { offset: hit + 0.06, opacity: 1, transform: place(cx, cy, -4, 1) },
          { offset: away, opacity: 1, transform: place(cx, cy, -4, 1) },
          { offset: 1, opacity: 0, transform: place(purse.x, purse.y, 8, 0.14) },
        ]}
        ms={ms}
        rest={2}
        className="absolute start-0 top-0 w-48"
      >
        <LotFace lot={lot} />
        <div className="absolute inset-0 flex items-center justify-center">
          <StampMark text={WORDS.sold} sub={`${name} · ${String(amount)}`} delay={stampAt} tilt={-10} size="text-48" plaque />
          <InkSplat delay={stampAt + 60} className="absolute -inset-6" />
        </div>
      </Act>
      <Ring x={strike.x} y={strike.y + 8} size={140} color="var(--color-gold-lit)" ms={460} delay={blow} />
      <GavelSwing pin={pin} size={size} blows={[blow]} ms={leaveAt} />
    </>
  )
}
