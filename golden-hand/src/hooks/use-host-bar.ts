import { useEffect } from 'react'
import { showHostBar } from '@/lib/miniapp'

/** The app's bar while `shown`; without it the game's own navigation is the way out. Back when the screen goes. */
export function useHostBar(shown: boolean): void {
  useEffect(() => {
    showHostBar(shown)
    return () => {
      showHostBar(true)
    }
  }, [shown])
}
