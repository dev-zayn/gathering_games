import { Check } from 'lucide-react'
import type { SalfaView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { nameFor } from '../lib/players'
import { DockFrame } from './DockFrame'
import { HostKeys } from './HostKeys'
import { TurnLine } from './TurnLine'

interface Props {
  view: SalfaView
  me: string
}

/** Out loud: who asks whom; the asker says when it's asked and answered. */
export function TalkPanel({ view, me }: Props) {
  const turn = view.turn
  if (!turn) return null
  const mine = turn.asker === me
  const asked = turn.target === me
  return (
    <DockFrame>
      <TurnLine view={view} me={me} />
      <p className="text-14 leading-snug text-ink-soft">
        {mine
          ? `اسأل ${nameFor(view, turn.target, me)} بصوت عالي سؤال عن السالفة. لمّح، لا تفضحها.`
          : asked
            ? 'جاوب بصوت عالي: لا توضّح هواية، ولا تغمّض هواية.'
            : 'اسمعوا زين: منو جوابه غريب؟'}
      </p>
      {view.can.asked && (
        <Button size="lg" variant={mine ? 'mint' : 'paper'} onClick={() => { realtime.act({ type: 'asked' }) }}>
          <Check />
          {mine ? 'سألته وجاوبني' : 'سأله وجاوب'}
        </Button>
      )}
      <HostKeys view={view} mine={mine} />
    </DockFrame>
  )
}
