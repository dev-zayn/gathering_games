import { ShowRules } from '@/features/most-likely/lobby/ShowRules'
import { GameSheet } from './GameSheet'

/** How منو أكثر واحد؟ is played, in a sheet over the door or the room. */
export function RulesSheet({ onClose }: { onClose: () => void }) {
  return (
    <GameSheet title="شلون نلعب؟" description="قواعد منو أكثر واحد" onClose={onClose}>
      <ShowRules className="pb-2" />
    </GameSheet>
  )
}
