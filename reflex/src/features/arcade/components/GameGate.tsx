import { useState, type ReactNode } from 'react'
import { useRealtime } from '@/lib/realtime/connection'
import { GAME } from '../data/games'
import { GameIntro } from './GameIntro'

interface Props {
  children: ReactNode
}

/**
 * The app's splash is the loading screen. Opened outside a room the game then
 * boots through its poster, the game mounted underneath until «PRESS START»;
 * in a room's round the splash hands straight over to the game.
 */
export function GameGate({ children }: Props) {
  const { phase } = useRealtime()
  const [booting, setBooting] = useState(true)
  return (
    <>
      {children}
      {booting && phase === 'no-room' && (
        <GameIntro
          game={GAME}
          onDone={() => {
            setBooting(false)
          }}
        />
      )}
    </>
  )
}
