import { AnimatePresence } from 'framer-motion'
import type { DominoView } from '@shared/protocol'
import { MoreSheet } from './MoreSheet'
import { RulesSheet } from './RulesSheet'
import { SlateSheet } from './SlateSheet'
import { sheets, useSheet } from './sheets-store'

/** The one sheet this phone has open, sliding up over the table. */
export function SheetsLayer({ view, isHost }: { view: DominoView; isHost: boolean }) {
  const sheet = useSheet()
  return (
    <AnimatePresence>
      {sheet?.kind === 'more' && <MoreSheet key="more" isHost={isHost} />}
      {sheet?.kind === 'rules' && <RulesSheet key="rules" onClose={sheets.close} />}
      {sheet?.kind === 'slate' && <SlateSheet key="slate" view={view} />}
    </AnimatePresence>
  )
}
