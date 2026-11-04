import { MonopolyRules } from '../lobby/MonopolyRules'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

/** How it is played, from ⋮, in the middle of a game. */
export function RulesSheet() {
  return (
    <SlabSheet
      title="القواعد"
      tall
      onClose={sheets.close}
      onBack={() => {
        sheets.open({ kind: 'more' })
      }}
    >
      <MonopolyRules bare />
    </SlabSheet>
  )
}
