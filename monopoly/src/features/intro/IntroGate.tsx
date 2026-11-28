import { useState, type ReactNode } from 'react'
import { useRealtime } from '@/lib/realtime/connection'
import { introStore } from './intro-store'
import { TitleScreen } from './TitleScreen'

/**
 * The app's splash loads the game. Outside a room the blank deed then lies over it until stamped;
 * a room's round goes straight to the game. The door under it is told when the paper starts to peel.
 */
export function IntroGate({ children }: { children: ReactNode }) {
  const { phase } = useRealtime()
  const [closed, setClosed] = useState(true)
  return (
    <>
      {children}
      {closed && phase === 'no-room' && (
        <TitleScreen
          onPeel={introStore.open}
          onDone={() => {
            introStore.open()
            setClosed(false)
          }}
        />
      )}
    </>
  )
}
