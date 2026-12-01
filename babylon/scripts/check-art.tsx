// Every drawing rendered once, every card in every finish: a path with NaN or undefined in it
// is a broken helper. `bun scripts/check-art.tsx` prints BAD lines, then the count.
import { renderToStaticMarkup } from 'react-dom/server'
import type { ReactElement } from 'react'
import { HAND_TYPES, RANKS, SUITS, type KeeperId, type SealId } from '../shared/run/types'
import { SEAL_IDS, ITEM_IDS, KEEPER_IDS } from '../shared/run'
import { CardBack, CardFace, SuitGlyph } from '../src/features/babylon/art/cards'
import { SealArt } from '../src/features/babylon/art/seals'
import { ItemArt } from '../src/features/babylon/art/items'
import { KeeperArt } from '../src/features/babylon/art/keepers'
import { Coin, GateArch, LionFrieze, Rosette, Ziggurat } from '../src/features/babylon/art/props'
const all: [string, ReactElement][] = []
for (const s of SUITS) { all.push([`glyph ${s}`, <SuitGlyph suit={s} />]); for (const r of RANKS) for (const f of [undefined, 'glazed', 'inscribed', 'golden'] as const) for (const x of [false, true]) all.push([`card ${String(r)} ${s} ${String(f)} ${String(x)}`, <CardFace rank={r} suit={s} finish={f} silenced={x} />]) }
all.push(['back', <CardBack />])
for (const id of SEAL_IDS) all.push([`seal ${id}`, <SealArt id={id as SealId} />])
for (const id of ITEM_IDS) all.push([`item ${id}`, <ItemArt id={id} />])
for (const id of KEEPER_IDS) all.push([`keeper ${id}`, <KeeperArt id={id as KeeperId} />])
for (const [n, C] of [['coin', Coin], ['gate', GateArch], ['lion', LionFrieze], ['rosette', Rosette], ['zig', Ziggurat]] as const) all.push([n, <C />])
void HAND_TYPES
for (const [name, el] of all) if (/NaN|undefined|Infinity/.test(renderToStaticMarkup(el))) console.log('BAD', name)
console.log('checked', all.length)
