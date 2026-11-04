import { useState, type ReactNode } from 'react'
import { useRealtime } from '@/lib/realtime/connection'
import { GateIntro } from './GateIntro'

/** The app's splash loads the game. Outside a room the palace doors then stay shut over it until opened; a room's round goes straight to the game. */
export function IntroGate({ children }: { children: ReactNode }) {
  const { phase } = useRealtime()
  const [closed, setClosed] = useState(true)
  return (
    <>
      {children}
      {closed && phase === 'no-room' && (
        <GateIntro
          onDone={() => {
            setClosed(false)
          }}
        />
      )}
    </>
  )
}
