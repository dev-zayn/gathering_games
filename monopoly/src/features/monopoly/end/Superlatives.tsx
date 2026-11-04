import { m, useReducedMotion } from 'framer-motion'
import type { MonopolyView } from '@shared/protocol'
import { TokenRing } from '../hud/TokenRing'
import { playerOf } from '../lib/players'
import { superlatives } from '../lib/superlatives'

/** The funny titles, one paper each, only for what really happened. */
export function Superlatives({ view }: { view: MonopolyView }) {
  const still = useReducedMotion()
  const list = superlatives(view)
  if (list.length === 0) return null
  return (
    <ul aria-label="الألقاب" className="grid grid-cols-2 gap-2">
      {list.map((s, i) => {
        const player = playerOf(view, s.who)
        return (
          <m.li
            key={s.id}
            initial={still ? false : { scale: 0.7, rotate: i % 2 ? 4 : -4, opacity: 0 }}
            animate={{ scale: 1, rotate: i % 2 ? 1 : -1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 1.2 + i * 0.1 }}
            className="flex min-w-0 flex-col gap-0.5 rounded-control paper-face p-2 shadow-court"
          >
            <p className="font-decree text-17 leading-tight text-crimson">{s.title}</p>
            <p className="flex min-w-0 items-center gap-1 text-12 font-semibold">
              <TokenRing token={player?.token ?? null} className="size-6 border-2 shadow-none" />
              <span className="min-w-0 truncate">{player?.you ? 'إنت' : player?.name}</span>
            </p>
            <p className="text-11 leading-tight text-paper-soft">{s.line}</p>
          </m.li>
        )
      })}
    </ul>
  )
}
