import { m } from 'framer-motion'
import { Bulbs, Tile } from '../art'
import { useWins } from '../lib/bests'
import { RISE } from './door-motion'

/** A little chain on the terrazzo under the bulbs, a double standing crosswise, one tile rocking; this phone's wins under it. */
export function DoorScene() {
  const wins = useWins()
  const total = wins.easy + wins.medium + wins.hard
  return (
    <m.div variants={RISE} className="relative mt-3 flex flex-col items-center short:mt-1">
      <div dir="ltr" className="relative aspect-[16/9] w-[86%] max-w-80 short:w-[66%]">
        <Bulbs className="live absolute inset-x-0 top-0 h-[22%] w-full" />
        <div className="absolute top-[42%] left-[4%] flex w-[92%] rotate-[-3deg] items-center">
          <Tile a={2} b={5} className="w-[22%]" />
          <Tile a={5} b={5} vertical className="w-[11%]" />
          <Tile a={5} b={1} className="w-[22%]" />
          <Tile a={1} b={6} className="w-[22%]" />
          <span className="relative w-[22%] -translate-y-[30%]">
            <Tile a={6} b={6} className="tile-rock live w-full" />
          </span>
        </div>
      </div>
      {total > 0 && <p className="mt-1 text-12 font-semibold text-ink-soft">{`فزت على الكمبيوتر ${String(total)} ${total === 1 ? 'مرة' : 'مرات'}${wins.hard > 0 ? ` (${String(wins.hard)} على الصعب)` : ''}`}</p>}
    </m.div>
  )
}
