import { m } from 'framer-motion'
import { GateArch } from '../art/props'
import { gateName } from '@shared/run'
import { num } from '../lib/format'
import { useBests } from '../lib/bests'
import { CardFan } from './CardFan'
import { RISE } from './door-motion'

/** Where a best reach stands, in words: the gate it got to. */
const reached = (reach: number) => (reach >= 24 ? 'دخلت بابل' : gateName(Math.floor(reach / 3) + 1))

/** The Ishtar Gate at night with a hand of cards in its doorway, and this phone's bests under it. */
export function DoorScene() {
  const bests = useBests()
  return (
    <m.div variants={RISE} className="relative mt-2 flex flex-col items-center">
      <div className="relative w-full max-w-sm">
        <GateArch className="h-auto w-full short:max-h-40" />
        <CardFan className="absolute inset-x-0 bottom-[6%] mx-auto h-[46%]" />
      </div>
      {bests.reach > 0 && (
        <p className="mt-1 flex gap-3 text-12 font-semibold text-ink-soft">
          <span>{`أبعد وصول: ${reached(bests.reach)}`}</span>
          {bests.play > 0 && <span>{`أكبر لعبة: ${num(bests.play)}`}</span>}
        </p>
      )}
    </m.div>
  )
}
