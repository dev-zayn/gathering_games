import { useLayoutEffect } from 'react'
import type { MonopolyView } from '@shared/protocol'
import { director } from './director'

/**
 * Plays the table's fresh lines on this phone (see `director`). A layout effect,
 * so the keys know the director is busy before a frame of the new view paints.
 * Safe to call from more than one place: the same view fed twice is nothing.
 */
export function useDirector(view: MonopolyView | null, me: string): void {
  useLayoutEffect(() => director.mount(), [])
  useLayoutEffect(() => {
    if (view) director.feed(view, me)
  }, [view, me])
}
