import { RulesList } from '../lobby/RulesList'
import { PaperSheet } from './PaperSheet'

/** How a hand goes, from inside the game or the front door. */
export function RulesSheet({ onClose }: { onClose?: () => void }) {
  return (
    <PaperSheet title="شلون نلعب" description="قواعد برا السالفة" onClose={onClose}>
      <RulesList />
    </PaperSheet>
  )
}
