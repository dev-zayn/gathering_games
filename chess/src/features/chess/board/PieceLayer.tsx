import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import type { Square } from '@shared/chess/types'
import type { Shown, ShownPiece } from '@shared/shown'
import { cn } from '@/lib/utils'
import { PieceArt } from '../art/pieces'
import { cellOf } from './geometry'
import { optimistic } from './optimistic'
import { usePlay } from './play-store'
import { useShown } from './shown-store'

/** How long a piece takes to glide to its square, ms at normal speed. */
export const GLIDE_MS = 260

interface Props {
  flip: boolean
  /** The beaten king, lying on its side. */
  toppled: Square | null
  /** A board of its own (the front door's); the table's otherwise. */
  board?: Shown
}

/**
 * The pieces, each one the same element from square to square, so a move is a glide.
 * A piece taken shrinks away; one brought back by a take-back grows in.
 */
export function PieceLayer({ flip, toppled, board }: Props) {
  const table = useShown()
  const shown = board ?? table
  const { dragId } = usePlay()
  const still = useReducedMotion()
  const moved = shown.last?.to ?? null
  return (
    <div className="pointer-events-none absolute inset-0">
      <AnimatePresence initial={false}>
        {shown.pieces.map((p) => (
          <Actor key={p.id} piece={p} flip={flip} still={!!still} top={p.id === dragId ? 30 : p.sq === moved ? 10 : 1} down={p.sq === toppled && p.type === 'k'} />
        ))}
      </AnimatePresence>
    </div>
  )
}

function Actor({ piece, flip, still, top, down }: { piece: ShownPiece; flip: boolean; still: boolean; top: number; down: boolean }) {
  const { col, row } = cellOf(piece.sq, flip)
  const at = { x: `${String(col * 100)}%`, y: `${String(row * 100)}%` }
  const instant = still || optimistic.instantId() === piece.id
  return (
    <m.div
      data-piece={piece.id}
      className="absolute top-0 size-1/8"
      style={{ zIndex: top, left: 0 }}
      initial={{ ...at, opacity: 0, scale: 0.6 }}
      animate={{ ...at, opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.35, rotate: piece.color === 'w' ? -30 : 30, transition: { duration: 0.24, ease: 'easeIn' } }}
      transition={instant ? { duration: 0 } : { type: 'tween', ease: [0.22, 1, 0.36, 1], duration: GLIDE_MS / 1000 }}
    >
      <PieceArt
        type={piece.type}
        color={piece.color}
        className={cn('size-full origin-[50%_88%] scale-[1.12] transition-transform duration-700 ease-out', down && (piece.color === 'w' ? '-rotate-90 translate-y-[18%]' : 'rotate-90 translate-y-[18%]'))}
      />
    </m.div>
  )
}
