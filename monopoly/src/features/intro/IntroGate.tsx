import { useState, type ReactNode } from 'react'
import { useRealtime } from '@/lib/realtime/connection'
import { TitleScreen } from './TitleScreen'

/** The app's splash loads the game. Outside a room the blank deed then lies over it until stamped; a room's round goes straight to the game. */
export function IntroGate({ children }: { children: ReactNode }) {
  const { phase } = useRealtime()
  const [closed, setClosed] = useState(true)
  return (
    <>
      {children}
      {closed && phase === 'no-room' && (
        <TitleScreen
          onDone={() => {
            setClosed(false)
          }}
        />
      )}
    </>
  )
}
