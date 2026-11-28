import { MonopolyRules } from '../lobby/MonopolyRules'
import { SlabSheet } from './SlabSheet'

/** How it is played: from ⋮ in the middle of a game (back to ⋮), or from the front door. */
export function RulesSheet({ onClose, onBack }: { onClose: () => void; onBack?: () => void }) {
  return (
    <SlabSheet title="القواعد" tall onClose={onClose} onBack={onBack}>
      <MonopolyRules bare />
    </SlabSheet>
  )
}
