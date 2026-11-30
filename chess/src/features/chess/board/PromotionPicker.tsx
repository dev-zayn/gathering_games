import { m } from 'framer-motion'
import type { Move, Side } from '@shared/chess/types'
import { PieceArt } from '../art/pieces'
import { playStore, usePlay } from './play-store'
import { submitMove } from './submit'

const CHOICES = ['q', 'r', 'b', 'n'] as const
const NAMES = { q: 'وزير', r: 'طابية', b: 'فيل', n: 'حصان' } as const

/** A pawn on the last rank: what it becomes, four pieces on a walnut tray over the board. */
export function PromotionPicker({ legal, side, fen }: { legal: readonly Move[]; side: Side; fen: string }) {
  const { promo } = usePlay()
  if (!promo) return null
  const pick = (type: (typeof CHOICES)[number]) => {
    const m = legal.find((x) => x.from === promo.from && x.to === promo.to && x.promotion === type)
    if (m) submitMove(m, null, fen)
  }
  return (
    <div className="absolute inset-0 z-40 grid place-items-center">
      <button
        type="button"
        aria-label="رجوع"
        className="absolute inset-0 bg-palace/60"
        onClick={() => {
          playStore.patch({ promo: null, selected: null })
        }}
      />
      <m.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 480, damping: 26 }}
        className="relative flex flex-col items-center gap-2 rounded-card border-2 border-gold-deep wood-face p-3 shadow-court"
      >
        <p className="font-decree text-18 text-gold-lit">البيدق يصير…</p>
        <div className="flex gap-2">
          {CHOICES.map((t) => (
            <button
              key={t}
              type="button"
              aria-label={NAMES[t]}
              onClick={() => {
                pick(t)
              }}
              className="flex flex-col items-center gap-0.5 rounded-control bg-square-light p-1 shadow-key active:translate-y-0.5 active:shadow-key-pressed"
            >
              <PieceArt type={t} color={side} className="size-14" />
              <span className="text-11 font-bold text-paper-ink">{NAMES[t]}</span>
            </button>
          ))}
        </div>
      </m.div>
    </div>
  )
}
