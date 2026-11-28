import { UnoRules } from '@/features/giant-uno/lobby/UnoRules'
import { GameSheet } from './GameSheet'

/** How بقت وحدة! is played, and what each special card does, in a sheet over the door. */
export function RulesSheet({ onClose }: { onClose: () => void }) {
  return (
    <GameSheet title="شلون نلعب؟" description="قواعد بقت وحدة والورق الخاص" onClose={onClose}>
      <UnoRules bare />
    </GameSheet>
  )
}
