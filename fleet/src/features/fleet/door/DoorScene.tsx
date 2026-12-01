import { m } from 'framer-motion'
import { Radar } from '../art/props'
import { useBest } from '../lib/bests'
import { RISE } from './door-motion'

/** The command centre's radar console, and this phone's best classic win against the computer under it. */
export function DoorScene() {
  const best = useBest()
  return (
    <m.div variants={RISE} className="relative mt-2 flex flex-col items-center">
      <Radar className="live h-auto w-full max-w-sm short:max-h-40" />
      {best !== null && <p className="mt-1 text-12 font-semibold text-ink-soft">{`أفضل نصر كلاسيكي: ${String(best)} ضربة`}</p>}
    </m.div>
  )
}
