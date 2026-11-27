import { RulesList } from '../lobby/RulesList'
import { PaperSheet } from './PaperSheet'

/** How a hand goes, from inside the game. */
export function RulesSheet() {
  return (
    <PaperSheet title="شلون نلعب" description="قواعد برا السالفة">
      <RulesList />
    </PaperSheet>
  )
}
