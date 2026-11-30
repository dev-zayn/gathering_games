import type { Move } from '@shared/chess/types'
import type { ChessEvent } from '@shared/protocol'
import { realtime } from '@/lib/realtime/connection'
import { capture, place, promote } from '@/lib/sound'
import { optimistic } from './optimistic'
import { playStore } from './play-store'
import { shownStore } from './shown-store'

/** A move as the event the host will say for it. */
export function eventOf(m: Move, ply: number): Extract<ChessEvent, { k: 'move' }> {
  return {
    k: 'move',
    ply,
    by: m.color,
    uci: m.uci,
    san: m.san,
    from: m.from,
    to: m.to,
    piece: m.piece,
    ...(m.captured ? { captured: m.captured } : {}),
    ...(m.promotion ? { promotion: m.promotion } : {}),
    ...(m.castle ? { castle: m.castle } : {}),
    ...(m.enPassant ? { ep: true as const } : {}),
    ...(m.check ? { check: true as const } : {}),
    ...(m.mate ? { mate: true as const } : {}),
  }
}

/** This phone's move: on its own board at once, with its knock, then to the host. */
export function submitMove(m: Move, droppedId: number | null, fen: string): void {
  optimistic.mark(m.uci, droppedId)
  shownStore.apply(eventOf(m, shownStore.get().ply + 1))
  playStore.patch({ selected: null, promo: null, hint: null, dragId: null, sent: fen })
  if (m.captured) capture()
  else place(m.piece === 'k' || m.piece === 'q')
  if (m.castle) window.setTimeout(() => { place() }, 160)
  if (m.promotion) promote()
  realtime.act({ type: 'move', uci: m.uci })
}
