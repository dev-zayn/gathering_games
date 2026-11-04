import { MonopolyRules } from '@/features/monopoly/lobby/MonopolyRules'
import { SoloDoor } from '@/features/monopoly/lobby/SoloDoor'

/** The game's own part of its front door: a game against the computer, and how it is played. */
export function GameDoor() {
  return (
    <>
      <SoloDoor />
      <MonopolyRules />
    </>
  )
}
