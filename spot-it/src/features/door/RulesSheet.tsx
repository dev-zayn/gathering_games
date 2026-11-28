import { SpotRules } from '@/features/spot-it/components/SpotRules'
import { SouqSheet } from './SouqSheet'

/** How لگطها is played, and the five mini-games, in a sheet over the door. */
export function RulesSheet({ onClose }: { onClose: () => void }) {
  return (
    <SouqSheet title="شلون نلعب؟" description="قواعد لگطها والألعاب الخمسة" onClose={onClose}>
      <SpotRules bare />
    </SouqSheet>
  )
}
