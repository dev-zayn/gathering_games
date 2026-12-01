import { m } from 'framer-motion'
import { GAME } from '../data/game'
import { SLAM, UNROLL } from './door-motion'
import { Logo } from './Logo'

/** The stencil title over a khaki ribbon with what the game is. */
export function DoorTitle() {
  return (
    <header className="mt-3 flex flex-col items-center short:mt-2">
      <h1 className="sr-only">{GAME.title}</h1>
      <m.div variants={SLAM} aria-hidden>
        <Logo className="text-40 short:text-32" />
      </m.div>
      <m.p variants={UNROLL} className="relative z-10 mt-2 ribbon-cut paper-face px-8 pt-1 pb-0.5 font-decree text-16 leading-snug shadow-court short:text-14">
        {GAME.subtitle}
      </m.p>
    </header>
  )
}
