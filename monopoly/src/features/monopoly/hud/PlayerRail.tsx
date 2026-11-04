import { useEffect, useRef } from 'react'
import type { MonopolyView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { selfFirst } from '../lib/players'
import { sheets } from '../sheets/sheets-store'
import { useShown } from '../stage/shown-store'
import { PlayerChip } from './PlayerChip'

interface Props {
  view: MonopolyView
  me: string
  now: number
}

/** More than this and the chips keep their width and the rail scrolls. */
const FITS = 5

/** The shelf across the top: every player's chip, self first, the current one lifted and kept in view. */
export function PlayerRail({ view, me, now }: Props) {
  const shown = useShown()
  const current = shown.turn ?? view.turn
  const list = selfFirst(view.players, me)
  const wide = list.length > FITS
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const chip = scroller.current?.querySelector('[aria-current="true"]')
    chip?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [current])

  return (
    <header aria-label="اللاعبين" className="pointer-events-auto fixed inset-x-0 top-0 z-30 mx-auto max-w-md pt-safe-1">
      <div
        ref={scroller}
        className={cn(
          'palace-ground mx-1 flex h-20 snap-x snap-proximity items-stretch gap-0.5 overflow-x-auto overflow-y-clip rounded-b-card border-x border-b border-gold/35 px-1 pt-1 pb-1 shadow-slab',
          !wide && 'justify-center',
        )}
      >
        {list.map((p) => (
          <PlayerChip
            key={p.id}
            player={p}
            current={p.id === current}
            until={view.until}
            now={now}
            wide={wide}
            onTap={() => {
              sheets.open({ kind: 'portfolio', who: p.id })
            }}
          />
        ))}
      </div>
    </header>
  )
}
