import { AnimatePresence } from 'framer-motion'
import type { MonopolyView } from '@shared/protocol'
import { sheets, useSheet } from './sheets-store'
import { DeedDetail } from './DeedDetail'
import { LogSheet } from './LogSheet'
import { MoreSheet } from './MoreSheet'
import { Portfolio } from './Portfolio'
import { RulesSheet } from './RulesSheet'
import { TradeComposer } from './TradeComposer'
import { useDeedCamera } from './use-deed-camera'

interface Props {
  view: MonopolyView
  me: string
  now: number
  isHost: boolean
}

/** Whichever sheet this phone has open, above the HUD. */
export function SheetsLayer({ view, me, isHost }: Props) {
  const sheet = useSheet()
  useDeedCamera(sheet?.kind === 'deed' ? sheet.tile : null)
  const shown = (() => {
    if (!sheet) return null
    switch (sheet.kind) {
      case 'portfolio':
        return <Portfolio key="portfolio" view={view} me={me} who={sheet.who ?? me} />
      case 'deed':
        return <DeedDetail key={`deed-${String(sheet.tile)}`} view={view} me={me} tile={sheet.tile} from={sheet.from} />
      case 'trade':
        return <TradeComposer key="trade" view={view} me={me} draft={sheet.draft} />
      case 'log':
        return <LogSheet key="log" view={view} me={me} />
      case 'more':
        return <MoreSheet key="more" isHost={isHost} canResign={!view.players.find((p) => p.id === me)?.out && view.phase === 'play'} />
      case 'rules':
        return (
          <RulesSheet
            key="rules"
            onClose={sheets.close}
            onBack={() => {
              sheets.open({ kind: 'more' })
            }}
          />
        )
    }
  })()
  return <AnimatePresence>{shown}</AnimatePresence>
}
