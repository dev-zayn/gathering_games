import type { SalfaView } from '@shared/protocol'
import { CardSheet } from './CardSheet'
import { MoreSheet } from './MoreSheet'
import { RulesSheet } from './RulesSheet'
import { ThreadSheet } from './ThreadSheet'
import { useSheet } from './sheets-store'

interface Props {
  view: SalfaView
  me: string
  isHost: boolean
}

/** Whichever sheet this phone has open. */
export function SheetsLayer({ view, me, isHost }: Props) {
  const open = useSheet()
  switch (open) {
    case 'more':
      return <MoreSheet isHost={isHost} />
    case 'card':
      return view.card ? <CardSheet view={view} /> : null
    case 'thread':
      return <ThreadSheet view={view} me={me} />
    case 'rules':
      return <RulesSheet />
    case null:
      return null
  }
}
