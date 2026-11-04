import { useState } from 'react'
import type { MonopolyView } from '@shared/protocol'
import { Keychain } from '@/features/monopoly/art/props'
import { Amount } from '../hud/Amount'
import { foldersOf } from '../lib/holdings'
import { playerOf, selfFirst } from '../lib/players'
import { FolderRow } from './FolderRow'
import { PlayerSegments } from './PlayerSegments'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

/** The folder of deeds by colour; a key per player shows anyone's, read only. */
export function Portfolio({ view, me, who }: { view: MonopolyView; me: string; who: string }) {
  const [pick, setPick] = useState(who)
  const player = playerOf(view, pick)
  const mine = pick === me
  const folders = foldersOf(view.tiles, pick)
  const list = selfFirst(view.players, me)
  return (
    <SlabSheet
      title={mine ? 'أملاكي' : `أملاك ${player?.name ?? ''}`}
      onClose={sheets.close}
      tall
      head={<PlayerSegments players={list} value={pick} onChange={setPick} />}
    >
      <div className="flex flex-col gap-2 p-2.5">
        <p className="flex items-center gap-3 rounded-control border border-paper-soft/40 bg-paper-lit/70 px-2.5 py-1.5 text-12 font-semibold text-paper-soft">
          <span className="flex items-center gap-1">
            فلوس
            <Amount value={player?.cash ?? 0} className="text-16 text-paper-ink" />
          </span>
          <span className="flex items-center gap-1">
            ثروة
            <Amount value={player?.worth ?? 0} className="text-16 text-paper-ink" />
          </span>
          {(player?.jailCards ?? 0) > 0 && (
            <span className="ms-auto flex items-center gap-0.5">
              <Keychain className="size-5" />
              <bdi className="font-decree text-16 text-paper-ink">{player?.jailCards}</bdi>
            </span>
          )}
        </p>
        {folders.map((f) => (
          <FolderRow
            key={f.id}
            view={view}
            folder={f}
            mine={mine}
            onDeed={(tile) => {
              sheets.open({ kind: 'deed', tile, from: { kind: 'portfolio', who: pick } })
            }}
          />
        ))}
        {folders.length === 0 && (
          <p className="px-6 py-10 text-center font-deed text-18 leading-relaxed text-paper-soft">
            {mine ? 'الفايل فاضي. يلا اشتري شي!' : `${player?.name ?? ''} بعد ما عنده ولا طابو.`}
          </p>
        )}
      </div>
    </SlabSheet>
  )
}
