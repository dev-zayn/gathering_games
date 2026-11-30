import { useEffect, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { findMove, parseFen, play, toFen } from '@shared/chess'
import { applyEvent, shownFromFen, START, type Shown } from '@shared/shown'
import { cn } from '@/lib/utils'
import { Lantern } from '../art/props'
import { PieceLayer } from '../board/PieceLayer'
import { Squares } from '../board/Squares'
import { eventOf } from '../board/submit'
import { SHOW_GAMES } from '../data/showcase'
import { RISE } from './door-motion'

const STEP_MS = 850
const HOLD_MS = 2600

interface Frame {
  board: Shown
  fen: string
  at: number
}

const fresh = (): Frame => ({ board: shownFromFen(START), fen: START, at: 0 })

/** The next move of a game on the little board, or null at its end. */
function step(f: Frame, moves: readonly string[]): Frame | null {
  const uci = moves[f.at]
  if (!uci) return null
  const pos = parseFen(f.fen)
  const mv = findMove(pos, uci)
  if (!mv) return null
  return { board: applyEvent(f.board, eventOf(mv, f.at + 1)), fen: toFen(play(pos, mv)), at: f.at + 1 }
}

/**
 * Under the lantern, a little board plays the famous short games that end in a mate, one
 * after another: the beaten king falls, the game's name is said, and the next is set out.
 * A tap sets out the next at once.
 */
export function Showcase({ open }: { open: boolean }) {
  const still = useReducedMotion()
  const [game, setGame] = useState(0)
  const [frame, setFrame] = useState<Frame>(fresh)
  const show = SHOW_GAMES[game % SHOW_GAMES.length] ?? SHOW_GAMES[0]
  const done = !!show && frame.at >= show.moves.length

  useEffect(() => {
    if (!open || still || !show) return
    const t = window.setTimeout(
      () => {
        if (done) {
          setGame((g) => g + 1)
          setFrame(fresh())
          return
        }
        const next = step(frame, show.moves)
        if (!next) return
        // Silent: a door playing on its own must not click at the player forever.
        setFrame(next)
      },
      done ? HOLD_MS : frame.at === 0 ? 1200 : STEP_MS,
    )
    return () => {
      window.clearTimeout(t)
    }
  }, [open, still, show, done, frame])

  if (!show) return null
  const king = done ? (frame.board.pieces.find((p) => p.type === 'k' && p.color === frame.board.turn)?.sq ?? null) : null
  return (
    <m.div variants={RISE} className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-2 pt-1">
      <Lantern className="live pointer-events-none absolute -top-2 end-1 size-16 short:size-12" />
      <button
        type="button"
        aria-label={`${show.name}، دوس للعبة اللي بعدها`}
        onClick={() => {
          setGame((g) => g + 1)
          setFrame(fresh())
        }}
        className="relative aspect-square w-full max-w-60 short:max-w-40 rounded-control border-2 border-walnut-deep inlay-face p-1.5 shadow-court outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span dir="ltr" className="relative block size-full overflow-hidden rounded-[2px] ring-1 ring-gold-deep">
          <Squares flip={false} coords={false} />
          <PieceLayer flip={false} toppled={king} board={frame.board} />
          <AnimatePresence>
            {done && (
              <m.span
                dir="rtl"
                initial={{ scale: 2, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: -6 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 520, damping: 18 }}
                className="absolute inset-0 grid place-items-center"
              >
                <span className="rounded-control border-2 border-crimson-deep crimson-face px-3 pb-0.5 font-decree text-24 text-white shadow-key">كش ملك!</span>
              </m.span>
            )}
          </AnimatePresence>
        </span>
      </button>
      <AnimatePresence initial={false} mode="wait">
        <m.div key={game} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4, transition: { duration: 0.1 } }} className="flex flex-col items-center gap-0.5">
          <span className="rounded-control paper-face px-3 pt-0.5 font-decree text-17 leading-snug shadow-court">{show.name}</span>
          <span className="text-12 text-ink-soft">{show.line}</span>
        </m.div>
      </AnimatePresence>
      <div aria-hidden className="flex gap-1.5">
        {SHOW_GAMES.map((g, i) => (
          <span key={g.name} className={cn('h-1.5 rounded-full transition-all duration-300', i === game % SHOW_GAMES.length ? 'w-5 bg-gold' : 'w-1.5 bg-hairline-strong')} />
        ))}
      </div>
    </m.div>
  )
}
