import { AnimatePresence } from 'framer-motion'
import type { BabylonView } from '@shared/protocol'
import { RaceBoard } from '../end/RaceBoard'
import { DeckSheet } from './DeckSheet'
import { HandsSheet } from './HandsSheet'
import { ItemSheet } from './ItemSheet'
import { MoreSheet } from './MoreSheet'
import { RulesSheet } from './RulesSheet'
import { SealSheet } from './SealSheet'
import { sheets, useSheet } from './sheets-store'
import { SlabSheet } from './SlabSheet'

/** The one sheet this phone has open, sliding up over the table. */
export function SheetsLayer({ view, isHost, busy }: { view: BabylonView; isHost: boolean; busy: boolean }) {
  const sheet = useSheet()
  const run = view.run
  return (
    <AnimatePresence>
      {sheet?.kind === 'more' && <MoreSheet key="more" isHost={isHost} />}
      {sheet?.kind === 'rules' && <RulesSheet key="rules" onClose={sheets.close} />}
      {sheet?.kind === 'hands' && run && <HandsSheet key="hands" run={run} />}
      {sheet?.kind === 'deck' && run && <DeckSheet key="deck" run={run} />}
      {sheet?.kind === 'seal' && run && <SealSheet key={`seal-${String(sheet.uid)}`} run={run} uid={sheet.uid} busy={busy} />}
      {sheet?.kind === 'item' && run && <ItemSheet key={`item-${String(sheet.uid)}`} run={run} uid={sheet.uid} busy={busy} />}
      {sheet?.kind === 'race' && (
        <SlabSheet key="race" title="السباق" onClose={sheets.close} bare>
          <RaceBoard racers={view.racers} you={view.you} />
        </SlabSheet>
      )}
    </AnimatePresence>
  )
}
