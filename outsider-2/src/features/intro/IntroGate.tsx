import { useState, type ReactNode } from 'react'
import { useRealtime } from '@/lib/realtime/connection'
import { introStore } from './intro-store'
import { TitleScreen } from './TitleScreen'

/**
 * The app's splash loads the game. Outside a room the title then lies over the front door until
 * tapped; a room's round goes straight to the game. The door under it is told when the title lifts.
 */
export function IntroGate({ children }: { children: ReactNode }) {
  const { phase } = useRealtime()
  const [closed, setClosed] = useState(true)
  return (
    <>
      {children}
      {closed && phase === 'no-room' && (
        <TitleScreen
          onLift={introStore.open}
          onDone={() => {
            introStore.open()
            setClosed(false)
          }}
        />
      )}
    </>
  )
}
