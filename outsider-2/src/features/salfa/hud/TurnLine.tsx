import { ArrowLeft } from 'lucide-react'
import type { SalfaView } from '@shared/protocol'
import { nameFor, playerOf } from '../lib/players'
import { MiniFace } from './MiniFace'

interface Props {
  view: SalfaView
  me: string
}

/** Who asks whom, face to face, and which question of the hand it is. */
export function TurnLine({ view, me }: Props) {
  const turn = view.turn
  if (!turn) return null
  const asker = playerOf(view, turn.asker)
  const target = playerOf(view, turn.target)
  return (
    <div className="flex items-center gap-2">
      <MiniFace look={asker?.look ?? 0} mood="talk" className="size-11" />
      <span className="min-w-0 truncate font-display text-18 text-ink">{nameFor(view, turn.asker, me)}</span>
      <ArrowLeft aria-label="يسأل" className="size-5 shrink-0 text-saffron-deep" strokeWidth={3} />
      <span className="min-w-0 truncate font-display text-18 text-ink">{nameFor(view, turn.target, me)}</span>
      <MiniFace look={target?.look ?? 0} mood="think" className="size-11" />
      <span dir="ltr" className="ms-auto shrink-0 rounded-full border-2 border-ink bg-saffron-soft px-2 font-display text-12 text-ink">
        {`${String(turn.i)}/${String(turn.of)}`}
      </span>
    </div>
  )
}
