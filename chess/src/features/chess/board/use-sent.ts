import { useEffect } from 'react'
import { shownOf } from '@shared/shown'
import type { ChessView } from '@shared/protocol'
import { optimistic } from './optimistic'
import { playStore, usePlay } from './play-store'
import { shownStore } from './shown-store'

/** How long a move may wait for the host's answer before this phone gives up on it, ms. */
const PATIENCE = 4000

/**
 * A move sent waits for the host's answer: once the board has moved on, the hand is free
 * again. Never answered (refused, lost), the board goes back to the truth.
 */
export function useSent(view: ChessView | null): void {
  const { sent } = usePlay()
  const fen = view?.fen
  useEffect(() => {
    if (sent === null || fen === undefined) return
    if (fen !== sent) {
      playStore.patch({ sent: null })
      return
    }
    const t = window.setTimeout(() => {
      optimistic.reset()
      playStore.patch({ sent: null })
      if (view) shownStore.snap(shownOf(view))
    }, PATIENCE)
    return () => {
      window.clearTimeout(t)
    }
  }, [sent, fen, view])
}
