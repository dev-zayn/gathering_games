import { SkipForward, Vote } from 'lucide-react'
import type { SalfaView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'

/** The host's two keys while the questions go round: past a stalled turn, and to the vote early. */
export function HostKeys({ view, mine }: { view: SalfaView; mine: boolean }) {
  if (!view.can.skip && !view.can.callVote) return null
  return (
    <div className="flex gap-2">
      {view.can.skip && !mine && (
        <Button variant="paper" size="sm" className="flex-1" onClick={() => { realtime.act({ type: 'skip' }) }}>
          <SkipForward />
          عبّر هالدور
        </Button>
      )}
      {view.can.callVote && (
        <Button variant="pome" size="sm" className="flex-1" onClick={() => { realtime.act({ type: 'callVote' }) }}>
          <Vote />
          صوّتوا هسه
        </Button>
      )}
    </div>
  )
}
