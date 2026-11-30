import { useEffect, useRef } from 'react'
import type { Move, Side, Square } from '@shared/chess/types'
import { CheckFlare } from './CheckFlare'
import { boardEl } from './geometry'
import { Marks } from './Marks'
import { PieceLayer } from './PieceLayer'
import { usePlay } from './play-store'
import { usePrefs } from './prefs-store'
import { PromotionPicker } from './PromotionPicker'
import { useShown } from './shown-store'
import { Squares } from './Squares'
import { useBoardInput } from './use-board-input'

interface Props {
  flip: boolean
  /** The moves this phone may make now (none when it may not). */
  legal: readonly Move[]
  /** The side whose pawn may promote here (this phone's, or the one to move). */
  side: Side
  fen: string
  toppled: Square | null
}

/**
 * The board: maple and walnut in a frame of mother-of-pearl, the last move and the
 * picked-up piece marked under the pieces, the hand's taps and drags over them.
 */
export function Board({ flip, legal, side, fen, toppled }: Props) {
  const shown = useShown()
  const play = usePlay()
  const { coords } = usePrefs()
  const ref = useRef<HTMLDivElement>(null)
  const input = useBoardInput(legal, flip, fen)
  const targets = play.selected === null ? [] : targetsOf(legal, play.selected)

  useEffect(() => {
    boardEl.set(ref.current, flip)
    return () => {
      boardEl.set(null, false)
    }
  }, [flip])

  return (
    <div dir="ltr" className="relative aspect-square w-full rounded-card border-2 border-walnut-deep inlay-face p-[2.6%] shadow-court">
      <div className="relative size-full rounded-[3px] ring-2 ring-gold-deep">
        <div
          ref={ref}
          role="grid"
          aria-label="لوحة الشطرنج"
          data-own-feedback
          className="relative size-full touch-none rounded-[2px]"
          {...input}
        >
          <Squares flip={flip} coords={coords} />
          <Marks flip={flip} last={shown.last} selected={play.selected} targets={targets} hint={play.hint} />
          {shown.check !== null && <CheckFlare sq={shown.check} flip={flip} />}
          <PieceLayer flip={flip} toppled={toppled} />
        </div>
        <PromotionPicker legal={legal} side={side} fen={fen} />
      </div>
    </div>
  )
}

/** One mark a square: a pawn's four promotions are one place to go. */
function targetsOf(legal: readonly Move[], from: Square): Move[] {
  const byTo = new Map<Square, Move>()
  for (const m of legal) if (m.from === from && !byTo.has(m.to)) byTo.set(m.to, m)
  return [...byTo.values()]
}
