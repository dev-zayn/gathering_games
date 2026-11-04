import { Hammer } from 'lucide-react'
import type { MonopolyView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import type { Folder } from '../lib/holdings'
import { streetAt } from '@shared/data/board'
import { DeedChip } from './DeedChip'
import { GroupPips } from './GroupPips'

interface Props {
  view: MonopolyView
  folder: Folder
  /** Their folder only: the keys are this phone's. */
  mine: boolean
  onDeed: (tile: number) => void
}

/** One colour's papers in the folder: its tab, how much of the set is in hand, the deeds, and a quick «ابني» that picks the legal space. */
export function FolderRow({ view, folder, mine, onDeed }: Props) {
  const nextBuild = mine ? view.can.build.find((t) => folder.tiles.includes(t)) : undefined
  const cost = nextBuild === undefined ? 0 : (streetAt(nextBuild)?.build ?? 0)
  return (
    <section aria-label={folder.name} className="overflow-hidden rounded-control border border-paper-soft/40 bg-paper-deep/50">
      <div className="flex min-h-9 items-center gap-2 pe-1 ps-2" style={{ backgroundColor: folder.color, color: folder.ink }}>
        <h3 className="min-w-0 flex-1 truncate font-decree text-15 leading-tight">{folder.name}</h3>
        <span className="rounded-full bg-paper-lit px-1.5 py-0.5">
          <GroupPips have={folder.owned.length} of={folder.tiles.length} color={folder.color} />
        </span>
        {nextBuild !== undefined && (
          <Button
            size="sm"
            className="my-1 h-8 px-2 text-12"
            onClick={() => {
              realtime.act({ type: 'build', tile: nextBuild })
            }}
          >
            <Hammer />
            {`ابني ${String(cost)}`}
          </Button>
        )}
      </div>
      <div className="grid grid-cols-3 gap-1.5 p-1.5">
        {folder.owned.map((t) => (
          <DeedChip
            key={t.tile}
            tile={t.tile}
            level={t.level}
            mortgaged={t.mortgaged}
            onClick={() => {
              onDeed(t.tile)
            }}
          />
        ))}
      </div>
    </section>
  )
}
