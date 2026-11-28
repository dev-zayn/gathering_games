import { MafiaRules } from '@/features/mafia/lobby/MafiaRules'
import { GameSheet } from './GameSheet'

/** How المافيا is played, and what each card does, in a sheet over the door or the room. */
export function RulesSheet({ onClose }: { onClose: () => void }) {
  return (
    <GameSheet title="شلون نلعب؟" description="قواعد المافيا والأدوار" onClose={onClose}>
      <MafiaRules className="pb-2" />
    </GameSheet>
  )
}
