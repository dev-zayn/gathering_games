// Draws every picture once and checks its markup: `bun scripts/check-art.tsx`
// prints `BAD <name>` for any drawing with NaN, undefined or Infinity in it
// (a path built from a missing number), then how many it checked.
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { CHARM_IDS, DEALER_IDS, ITEM_IDS } from '../shared/run'
import { RANKS, SUITS, type Finish } from '../shared/run/types'
import { CardBack, CardFace, SuitGlyph } from '../src/features/golden-hand/art/cards'
import { CharmArt } from '../src/features/golden-hand/art/charms'
import { DealerArt } from '../src/features/golden-hand/art/dealers'
import { ItemArt } from '../src/features/golden-hand/art/items'
import { Chip, Entrance, Sunburst, TableLamp } from '../src/features/golden-hand/art/props'

const FINISHES: readonly (Finish | null)[] = [null, 'gloss', 'engraved', 'golden']
const drawings: [string, ReactElement][] = []

for (const suit of SUITS) {
  drawings.push([`suit ${suit}`, <SuitGlyph suit={suit} />])
  for (const rank of RANKS)
    for (const finish of FINISHES)
      for (const silenced of [false, true])
        drawings.push([`card ${String(rank)} ${suit} ${finish ?? 'plain'}${silenced ? ' silenced' : ''}`, <CardFace rank={rank} suit={suit} finish={finish} silenced={silenced} />])
}
drawings.push(['card back', <CardBack />])
for (const id of CHARM_IDS) drawings.push([`charm ${id}`, <CharmArt id={id} />])
for (const id of ITEM_IDS) drawings.push([`item ${id}`, <ItemArt id={id} />])
for (const id of DEALER_IDS) drawings.push([`dealer ${id}`, <DealerArt id={id} />])
drawings.push(['chip', <Chip />], ['sunburst', <Sunburst />], ['table lamp', <TableLamp />], ['entrance', <Entrance />])

let bad = 0
for (const [name, el] of drawings) {
  const markup = renderToStaticMarkup(el)
  if (/NaN|undefined|Infinity/.test(markup)) {
    bad++
    console.log(`BAD ${name}`)
  }
}
console.log(`checked ${String(drawings.length)}${bad ? `, ${String(bad)} bad` : ''}`)
if (bad) process.exit(1)
