import { m } from 'framer-motion'
import { Entrance } from '../art/props'
import { num } from '../lib/format'
import { useBests } from '../lib/bests'
import { reachWords } from '../lib/reach'
import { CardFan } from './CardFan'
import { RISE } from './door-motion'

/** The club's entrance at night with a hand of cards in its doorway, and this phone's bests under it. */
export function DoorScene() {
  const bests = useBests()
  return (
    <m.div variants={RISE} className="relative mt-2 flex flex-col items-center">
      <div className="relative w-full max-w-sm">
        <Entrance className="h-auto w-full short:max-h-40" />
        <CardFan className="absolute inset-x-0 bottom-[6%] mx-auto h-[46%]" />
      </div>
      {bests.reach > 0 && (
        <p className="mt-1 flex gap-3 text-12 font-semibold text-ink-soft">
          <span>{`أبعد وصول: ${reachWords(bests.reach)}`}</span>
          {bests.play > 0 && <span>{`أكبر لعبة: ${num(bests.play)}`}</span>}
        </p>
      )}
    </m.div>
  )
}
