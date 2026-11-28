import type { MonopolyView } from '@shared/protocol'
import { useBusy } from '@/features/monopoly/fx/busy-store'
import { nameOf, playerOf } from '../lib/players'
import { useShown } from '../stage/shown-store'
import { AskRentKey } from './AskRentKey'
import { ChromeRow } from './ChromeRow'
import { DockDecision } from './DockDecision'
import { trackDockLift } from './lib/dock-lift'
import { statusLine } from './lib/status-line'
import { PaperEdge } from './PaperEdge'
import { TokenRing } from './TokenRing'

interface Props {
  view: MonopolyView
  me: string
  now: number
  isHost: boolean
}

/**
 * The bottom of the phone, under the thumbs: a lapis slab with a paper strip
 * saying what is going on and the small keys, and floating over the board just
 * above it this phone's decision, once the theatre has caught up.
 */
export function ActionDock({ view, me, now }: Props) {
  const busy = useBusy(view)
  const shown = useShown()
  const who = shown.turn ?? view.turn
  const token = playerOf(view, who)?.token ?? null
  const line = busy ? (who === me ? 'دورك…' : `دور ${nameOf(view, who)}…`) : statusLine(view, me)
  return (
    <>
      <footer aria-label="شتسوّي" className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-md flex-col items-stretch">
        {!busy && (
          <div ref={trackDockLift} className="flex flex-col items-center px-3 pb-2">
            <DockDecision view={view} me={me} now={now} />
          </div>
        )}
        <div className="pointer-events-auto">
          <PaperEdge />
          <p role="status" aria-live="polite" className="paper-face -mt-px flex min-h-8 items-center gap-1.5 px-3 pb-0.5">
            <TokenRing token={token} className="size-6 border-2" />
            <span className="min-w-0 flex-1 truncate font-deed text-15 font-bold">{line}</span>
          </p>
          <div className="palace-ground border-t-2 border-gold-deep px-2 pt-1.5 pb-safe-2">
            <ChromeRow view={view} me={me} />
          </div>
        </div>
      </footer>
      {!busy && view.can.askRent && <AskRentKey view={view} now={now} />}
    </>
  )
}
