import { Handshake } from 'lucide-react'
import { BOARD, deedAt } from '@shared/data/board'
import { TOKENS } from '@shared/data/tokens'
import type { MonopolyView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { DeedCard } from '@/features/monopoly/docs'
import { Amount } from '../hud/Amount'
import { TokenRing } from '../hud/TokenRing'
import { deedLevel, foldersOf, ownedAt, rentNow, spaceNote } from '../lib/holdings'
import { colorOf, playerOf } from '../lib/players'
import { EMPTY_SIDE } from '../lib/trade'
import { DeedKeys } from './DeedKeys'
import { sheets, type SheetState } from './sheets-store'
import { SlabSheet } from './SlabSheet'

interface Props {
  view: MonopolyView
  me: string
  tile: number
  from?: SheetState
}

/** Any space on the board: a deed's real paper with its owner, its rent now and this phone's keys; any other space, what it does. */
export function DeedDetail({ view, me, tile, from }: Props) {
  const space = BOARD[tile]
  const deed = deedAt(tile)
  const own = ownedAt(view.tiles, tile)
  const owner = playerOf(view, own?.owner)
  const mine = own?.owner === me
  const rent = rentNow(view.tiles, tile)
  const dealable = own && !mine && view.can.offer && view.can.tradable.includes(tile)
  const folder = own ? foldersOf(view.tiles, own.owner).find((f) => f.tiles.includes(tile)) : undefined
  const footer = own && mine ? <DeedKeys view={view} own={own} /> : undefined
  return (
    <SlabSheet title={space?.name ?? ''} onClose={sheets.close} onBack={from ? () => { sheets.open(from) } : undefined} footer={footer}>
      {deed ? (
        <div className="flex gap-3 p-3">
          <DeedCard
            tile={tile}
            owner={owner ? { name: owner.name, color: colorOf(owner) } : null}
            level={deedLevel(view.tiles, tile)}
            fullSet={folder?.full}
            mortgaged={own?.mortgaged ?? false}
            live
            className="w-40 shrink-0"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h3 className="text-12 font-semibold text-paper-soft">صاحبها</h3>
              {owner ? (
                <p className="flex items-center gap-1.5 font-decree text-18 leading-tight">
                  <TokenRing token={owner.token} className="size-8 border-2" />
                  <span className="min-w-0 truncate">{owner.you ? 'إنت' : owner.name}</span>
                </p>
              ) : (
                <p className="font-decree text-18 leading-tight">{`البنك، بـ ${String(deed.price)}`}</p>
              )}
              {owner?.token && <p className="text-11 text-paper-soft">{TOKENS[owner.token].name}</p>}
            </div>
            {own && (
              <div className="flex flex-col gap-1">
                <h3 className="text-12 font-semibold text-paper-soft">الإيجار هسه</h3>
                {rent.kind === 'amount' && <Amount value={rent.amount} className="text-32" coinClass="size-7" />}
                {rent.kind === 'times' && <p className="font-decree text-24 leading-tight">{`${String(rent.times)} × الزار`}</p>}
                <p className="text-12 leading-snug text-paper-soft">{rent.note}</p>
              </div>
            )}
            {dealable && (
              <Button
                variant="outline"
                onClick={() => {
                  sheets.open({ kind: 'trade', draft: { to: own.owner, give: EMPTY_SIDE, get: { ...EMPTY_SIDE, tiles: [tile] } } })
                }}
              >
                <Handshake />
                اعرض عليه
              </Button>
            )}
          </div>
        </div>
      ) : (
        <p className="p-6 text-center font-deed text-18 leading-relaxed">{space ? spaceNote(space) : ''}</p>
      )}
    </SlabSheet>
  )
}
