import { AnimatePresence } from 'framer-motion'
import type { ChessView } from '@shared/protocol'
import { MoreSheet } from './MoreSheet'
import { MovesSheet } from './MovesSheet'
import { RulesSheet } from './RulesSheet'
import { sheets, useSheet } from './sheets-store'

/** The one sheet this phone has open, sliding up over the table. */
export function SheetsLayer({ view, isHost }: { view: ChessView; isHost: boolean }) {
  const sheet = useSheet()
  return (
    <AnimatePresence>
      {sheet?.kind === 'moves' && <MovesSheet key="moves" sans={view.sans} />}
      {sheet?.kind === 'more' && <MoreSheet key="more" isHost={isHost} />}
      {sheet?.kind === 'rules' && <RulesSheet key="rules" onClose={sheets.close} />}
    </AnimatePresence>
  )
}
