import { Menu, MessagesSquare, ScrollText } from 'lucide-react'
import type { SalfaView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { useBusy } from '../fx/busy-store'
import { openSheet } from '../sheets/sheets-store'
import { Clock } from './Clock'
import { statusLine } from './lib/phase-words'
import { waitOf } from './waits'

interface Props {
  view: SalfaView
  me: string
  now: number
}

/** The game's own top: «أكثر», this phone's card, the talk so far, what the table is doing, the clock. */
export function TopBar({ view, me, now }: Props) {
  const busy = useBusy()
  const typed = view.options.mode === 'type'
  return (
    <header className="relative z-30 flex shrink-0 items-center gap-2 px-3 pt-safe-2 pb-1">
      <Button variant="paper" size="icon" aria-label="أكثر" onClick={() => { openSheet('more') }}>
        <Menu />
      </Button>
      {view.card && (
        <Button variant="paper" size="icon" aria-label="ورقتي" onClick={() => { openSheet('card') }}>
          <ScrollText />
        </Button>
      )}
      {typed && (
        <Button variant="paper" size="icon" aria-label="الأسئلة والأجوبة" className="relative" onClick={() => { openSheet('thread') }}>
          <MessagesSquare />
          {view.thread.length > 0 && (
            <span dir="ltr" className="absolute -end-1.5 -top-1.5 grid size-5 place-items-center rounded-full border-2 border-ink bg-saffron font-display text-11 leading-none text-ink">
              {view.thread.length}
            </span>
          )}
        </Button>
      )}
      <p aria-live="polite" className="min-w-0 flex-1 truncate text-center font-display text-15 leading-tight text-ink">
        {busy ? '' : statusLine(view, me)}
      </p>
      {!busy && <Clock until={view.until} now={now} total={waitOf(view)} />}
    </header>
  )
}
