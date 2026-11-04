import { WORDS } from '../data/words'
import { Act } from './Act'
import { BarsDrop } from './BarsDrop'
import { InkSplat } from './InkSplat'
import { PoliceWash } from './PoliceWash'
import { StampMark } from './StampMark'

interface Props {
  /** The bars hit, ms. */
  slam: number
  rise: number
  ms: number
  sub?: string
}

/** Lights, then the cell door over the whole screen, and «توقيف!» stamped on it. */
export function JailDrama({ slam, rise, ms, sub }: Props) {
  return (
    <>
      <PoliceWash ms={ms} />
      <BarsDrop slam={slam} rise={rise} ms={ms} />
      <Act
        kf={[
          { offset: 0, opacity: 1 },
          { offset: rise / ms, opacity: 1 },
          { offset: Math.min(0.999, (rise + 90) / ms), opacity: 0 },
          { offset: 1, opacity: 0 },
        ]}
        ms={ms}
        rest={0}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="relative">
          <StampMark text={WORDS.arrested} sub={sub} delay={slam + 110} ms={150} tilt={-9} size="text-64" plaque />
          <InkSplat delay={slam + 200} ms={700} className="absolute -inset-x-6 -inset-y-10" />
        </div>
      </Act>
    </>
  )
}
