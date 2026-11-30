import { useMemo } from 'react'
import { legalMoves, parseFen } from '@shared/chess'
import type { Move } from '@shared/chess/types'

const NONE: readonly Move[] = []

/** The moves this phone may make now: none unless it is its move and the board on screen is the truth. */
export function useLegal(fen: string, open: boolean): readonly Move[] {
  return useMemo(() => (open ? legalMoves(parseFen(fen)) : NONE), [fen, open])
}
