import { m } from 'framer-motion'
import type { Side } from '@shared/chess/types'
import { PieceArt } from '../../art/pieces'
import { Crown } from '../../art/props'

interface Props {
  title: string
  line: string
  /** The winner's side, or null for a draw. */
  winner: Side | null
}

/** The game decided: a brass title slams down over the board, the winner's king crowned, or the two kings side by side for a draw. */
export function OverBanner({ title, line, winner }: Props) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-palace/55">
      <m.div
        initial={{ scale: 1.8, opacity: 0, rotate: -6 }}
        animate={{ scale: 1, opacity: 1, rotate: -2 }}
        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
        className="flex flex-col items-center gap-2"
      >
        <div className="relative flex items-end gap-1">
          {winner ? (
            <>
              <m.span
                className="absolute inset-x-0 -top-10 mx-auto size-14"
                initial={{ y: -80, opacity: 0, rotate: -20 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ delay: 0.35, type: 'spring', stiffness: 380, damping: 14 }}
              >
                <Crown className="size-full" />
              </m.span>
              <PieceArt type="k" color={winner} className="size-28 drop-shadow-xl" />
            </>
          ) : (
            <>
              <PieceArt type="k" color="w" className="size-24 -rotate-6 drop-shadow-xl" />
              <PieceArt type="k" color="b" className="size-24 rotate-6 drop-shadow-xl" />
            </>
          )}
        </div>
        <p dir="rtl" className="rounded-card border-3 border-gold-deep gold-face px-6 pb-1 font-decree text-40 leading-tight text-gold-ink shadow-key">
          {title}
        </p>
        <p dir="rtl" className="max-w-72 rounded-full border border-hairline-strong bg-palace/90 px-4 py-1 text-center text-14 font-semibold text-ink">
          {line}
        </p>
      </m.div>
    </div>
  )
}
