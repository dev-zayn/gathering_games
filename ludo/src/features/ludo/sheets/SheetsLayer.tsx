import { AnimatePresence } from 'framer-motion'
import type { LudoView } from '@shared/protocol'
import { MoreSheet } from './MoreSheet'
import { RulesSheet } from './RulesSheet'
import { sheets, useSheet } from './sheets-store'

/** The one sheet this phone has open, sliding up over the board. */
export function SheetsLayer({ view, isHost }: { view: LudoView; isHost: boolean }) {
  const sheet = useSheet()
  return (
    <AnimatePresence>
      {sheet?.kind === 'more' && <MoreSheet key="more" view={view} isHost={isHost} />}
      {sheet?.kind === 'rules' && <RulesSheet key="rules" onClose={sheets.close} />}
    </AnimatePresence>
  )
}
