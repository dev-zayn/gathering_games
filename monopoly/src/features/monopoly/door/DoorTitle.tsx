import { m } from 'framer-motion'
import { GAME } from '../data/game'
import { TabuLogo } from '../docs'
import { SLAM, UNROLL } from './door-motion'

/** The stamp's logo, a little crooked as a stamp lands, over a paper ribbon with what the game is. */
export function DoorTitle() {
  return (
    <header className="flex flex-col items-center">
      <h1 className="sr-only">{GAME.title}</h1>
      <m.div variants={SLAM}>
        <TabuLogo className="w-52 short:w-40" />
      </m.div>
      <m.p
        variants={UNROLL}
        className="relative z-10 -mt-3 ribbon-cut paper-face px-8 pt-1 pb-0.5 font-decree text-16 leading-snug shadow-court short:text-14"
      >
        {GAME.subtitle}
      </m.p>
    </header>
  )
}
