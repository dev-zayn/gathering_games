import { m } from 'framer-motion'
import { BoardPrint, Die, Pawn } from '../art'
import { useBest } from '../lib/bests'
import { RISE } from './door-motion'

/** The board on the table, tilted, a pawn of each colour out of its yard and a die thrown on it; this phone's best under it. */
export function DoorScene() {
  const best = useBest()
  return (
    <m.div variants={RISE} className="relative mt-3 flex flex-col items-center short:mt-1">
      <div dir="ltr" className="relative w-[74%] max-w-72 rotate-[-4deg] rounded-card border-3 border-lapis-deep bg-lapis p-1 shadow-court short:w-[52%]">
        <div className="relative aspect-square">
          <BoardPrint turns={0} />
          <Pawn colour={0} className="absolute top-[35%] left-[5.5%] w-[9%]" />
          <Pawn colour={1} className="absolute top-[2%] left-[52%] w-[9%]" />
          <Pawn colour={2} className="absolute top-[48.5%] left-[85.5%] w-[9%]" />
          <Pawn colour={3} className="absolute top-[82%] left-[39%] w-[9%]" />
          <Die value={6} className="die-rock live absolute top-[41%] left-[41%] w-[18%]" />
        </div>
      </div>
      {best !== null && <p className="mt-2 text-12 font-semibold text-ink-soft">{`أسرع فوز على الكمبيوتر: ${String(best)} دورًا`}</p>}
    </m.div>
  )
}
