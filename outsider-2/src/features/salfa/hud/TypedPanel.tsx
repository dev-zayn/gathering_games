import type { SalfaView } from '@shared/protocol'
import { nameFor } from '../lib/players'
import { Composer } from './Composer'
import { DockFrame } from './DockFrame'
import { Exchange } from './Exchange'
import { HostKeys } from './HostKeys'
import { TurnLine } from './TurnLine'

interface Props {
  view: SalfaView
  me: string
}

/** Typed: the asker writes, the one asked answers, everyone reads it as it lands. */
export function TypedPanel({ view, me }: Props) {
  const turn = view.turn
  if (!turn) return null
  const open = turn.step === 'a' ? view.thread[view.thread.length - 1] : undefined
  const mine = (turn.step === 'q' && turn.asker === me) || (turn.step === 'a' && turn.target === me)
  return (
    <DockFrame>
      <TurnLine view={view} me={me} />
      {open && <Exchange view={view} me={me} talk={open} typing />}
      {view.can.question ? (
        <Composer kind="question" to={nameFor(view, turn.target, me)} />
      ) : view.can.answer ? (
        <Composer kind="answer" to={nameFor(view, turn.asker, me)} />
      ) : (
        <p className="text-center text-14 text-ink-soft">
          {turn.step === 'q' ? `${nameFor(view, turn.asker, me)} يكتب سؤاله…` : `${nameFor(view, turn.target, me)} يكتب جوابه…`}
        </p>
      )}
      <HostKeys view={view} mine={mine} />
    </DockFrame>
  )
}
