import { BOARD } from '@shared/data/board'
import { WORDS } from '../data/words'
import { place } from '../lib/css'
import { Act } from './Act'
import { StampMark } from './StampMark'

interface Props {
  tile: number
  x: number
  y: number
  on: boolean
  ms: number
}

/** A slip slapped flat on the space, stamped «مرهون»; or the mark lifted, the slip gone. */
export function MortgageSlap({ tile, x, y, on, ms }: Props) {
  const yy = Math.max(70, y)
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(x, yy - 20, 12, 1.9) },
        { offset: 0.16, opacity: 1, transform: place(x, yy, -5, 0.94) },
        { offset: 0.26, opacity: 1, transform: place(x, yy, -5, 1) },
        { offset: 0.7, opacity: 1, transform: place(x, yy, -5, 1) },
        { offset: 1, opacity: 0, transform: on ? place(x, yy + 8, -5, 0.5) : place(x, yy - 34, 6, 0.96) },
      ]}
      ms={ms}
      rest={3}
      className="absolute start-0 top-0"
    >
      <div dir="rtl" className="paper-face relative flex min-w-32 flex-col items-center gap-1 rounded-control border border-paper-soft/50 px-3 pt-1 pb-2 shadow-court">
        <span className="whitespace-nowrap font-deed text-14 font-bold text-paper-ink">{BOARD[tile]?.name}</span>
        <StampMark text={on ? WORDS.mortgaged : WORDS.redeemed} delay={ms * 0.24} ms={ms * 0.14} tilt={-7} size="text-20" />
      </div>
    </Act>
  )
}
