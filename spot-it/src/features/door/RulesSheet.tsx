import { SpotRules } from '@/features/spot-it/components/SpotRules'
import { GameSheet } from './GameSheet'

/** How لگطها is played, and the five mini-games, in a sheet over the door. */
export function RulesSheet({ onClose }: { onClose: () => void }) {
  return (
    <GameSheet title="شلون نلعب؟" description="قواعد لگطها والألعاب الخمسة" onClose={onClose}>
      <SpotRules bare />
    </GameSheet>
  )
}
