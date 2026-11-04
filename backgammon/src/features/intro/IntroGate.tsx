import { useState, type ReactNode } from 'react'
import { useRealtime } from '@/lib/realtime/connection'
import { BoxIntro } from './BoxIntro'

/** The app's splash loads the game. Outside a room the box then sits over it until opened; a room's round goes straight to the game. */
export function IntroGate({ children }: { children: ReactNode }) {
  const { phase } = useRealtime()
  const [closed, setClosed] = useState(true)
  return (
    <>
      {children}
      {closed && phase === 'no-room' && (
        <BoxIntro
          onDone={() => {
            setClosed(false)
          }}
        />
      )}
    </>
  )
}
