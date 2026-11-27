import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { SalfaView } from '@shared/protocol'
import { useBusy } from '../fx/busy-store'
import { DealPanel } from './DealPanel'
import { GuessPanel } from './GuessPanel'
import { ResultPanel } from './ResultPanel'
import { TalkPanel } from './TalkPanel'
import { TypedPanel } from './TypedPanel'
import { VotePanel } from './VotePanel'

interface Props {
  view: SalfaView
  me: string
}

function panelFor(view: SalfaView, me: string): ReactNode {
  switch (view.phase) {
    case 'deal':
      return <DealPanel view={view} />
    case 'ask':
      return view.options.mode === 'type' ? <TypedPanel view={view} me={me} /> : <TalkPanel view={view} me={me} />
    case 'vote':
      return <VotePanel view={view} me={me} />
    case 'guess':
      return <GuessPanel view={view} me={me} />
    case 'result':
      return <ResultPanel view={view} me={me} />
    case 'over':
      return null
  }
}

/**
 * What this phone does now, at the bottom. While the theatre still plays what
 * already happened the keys wait, and their room stays as it was, so the rug
 * above doesn't move under a flight.
 */
export function Dock({ view, me }: Props) {
  const busy = useBusy()
  const box = useRef<HTMLDivElement>(null)
  const [held, setHeld] = useState(0)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const watch = new ResizeObserver(() => {
      if (el.offsetHeight > 0) setHeld(el.offsetHeight)
    })
    watch.observe(el)
    return () => {
      watch.disconnect()
    }
  }, [busy])
  if (view.phase === 'over') return null
  // The paper stays, empty, while the table catches up: the keys come back on it.
  if (busy) return <div aria-hidden className="shrink-0 rounded-t-sheet border-t-[2.5px] border-ink paper-grain opacity-70" style={{ height: held }} />
  return (
    <div ref={box} className="shrink-0">
      {panelFor(view, me)}
    </div>
  )
}
