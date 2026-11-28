import { m } from 'framer-motion'
import { Logo } from '../art'
import { GAME } from '../data/game'
import { SLAP, UNROLL } from './door-motion'

/** The logo slapped down a little crooked, over a ribbon cut from the rug's indigo border with what the game is. */
export function DoorTitle() {
  return (
    <header className="flex flex-col items-center">
      <h1 className="sr-only">{GAME.name}</h1>
      <m.div variants={SLAP}>
        <Logo className="live w-56 short:w-44" />
      </m.div>
      <m.div variants={UNROLL} className="relative z-10 -mt-4 drop-sticker short:-mt-3">
        <p className="ribbon-cut bg-ink p-0.5">
          <span className="block ribbon-cut bg-indigo px-8 pt-1 pb-1.5 font-display text-16 leading-snug text-paper short:text-14">
            {GAME.subtitle}
          </span>
        </p>
      </m.div>
    </header>
  )
}
