import { m } from 'framer-motion'
import { GAME } from '../data/game'
import { SLAM, UNROLL } from './door-motion'
import { Logo } from './Logo'

/** The title, and a ribbon of the board's ivory card with what the game is. */
export function DoorTitle() {
  return (
    <header className="mt-2 flex flex-col items-center short:mt-1">
      <h1 className="sr-only">{GAME.title}</h1>
      <m.div variants={SLAM} aria-hidden>
        <Logo className="text-64 short:text-48" />
      </m.div>
      <m.p variants={UNROLL} className="relative z-10 mt-2 ribbon-cut paper-face px-8 pt-1 pb-0.5 font-decree text-15 leading-snug shadow-court short:text-13">
        {GAME.subtitle}
      </m.p>
    </header>
  )
}
