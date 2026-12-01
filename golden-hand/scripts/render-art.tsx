// The contact sheet of اليد الذهبية's pixel art: `bun scripts/render-art.tsx`
// writes scripts/out/art.svg (git-ignored) and a PNG of it by macOS's Quick Look
// (scripts/out/art.svg.png): all 52 faces, every finish, the silenced card, the
// back, every charm, item and dealer, the props, at whole-number scales so the
// pixels stay square; then a strip at real size (a hand of 44 × 62 cards
// overlapped as the hand fans them, 52 px charms, 48 px dealers, 56 px items,
// 20 px chips). `bun scripts/render-art.tsx strip` (or cards, charms, items,
// dealers, props) writes only that sheet; zoom-*.svg(.png) show a family large.
import { mkdirSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import type { ReactElement, ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { CHARM_IDS, DEALER_IDS, ITEM_IDS } from '../shared/run'
import { RANKS, SUITS, type Rank, type Suit } from '../shared/run/types'
import { CardBack, CardFace, SuitGlyph } from '../src/features/golden-hand/art/cards'
import { CharmArt } from '../src/features/golden-hand/art/charms'
import { DealerArt } from '../src/features/golden-hand/art/dealers'
import { ItemArt } from '../src/features/golden-hand/art/items'
import { Chip, Entrance, Sunburst, TableLamp } from '../src/features/golden-hand/art/props'

const OUT = join(import.meta.dir, 'out')
const GROUND = '#0b0b0d'
const PANEL = '#1c1b20'

/** A drawing placed at (x, y), w × h, on a panel when `bg`. */
function Put({ x, y, w, h, bg, children }: { x: number; y: number; w: number; h: number; bg?: string; children: ReactElement }) {
  return (
    <g>
      {bg && <rect x={x} y={y} width={w} height={h} fill={bg} />}
      <svg x={x} y={y} width={w} height={h}>
        {children}
      </svg>
    </g>
  )
}

function Sheet({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={w} height={h} viewBox={`0 0 ${String(w)} ${String(h)}`}>
      <rect width={w} height={h} fill={GROUND} />
      {children}
    </svg>
  )
}

const face = (rank: Rank, suit: Suit, extra: Partial<Parameters<typeof CardFace>[0]> = {}) => <CardFace rank={rank} suit={suit} {...extra} />

/** A hand as the table fans it: 44 × 62 cards, each showing its right 45%, the first at the right, the fourth lifted. */
function Hand({ x, y, cards }: { x: number; y: number; cards: readonly ReactElement[] }) {
  return (
    <g>
      {cards.map((card, i) => (
        <Put key={String(i)} x={x + (cards.length - 1 - i) * 20} y={y + (i === 3 ? -12 : 0)} w={44} h={62}>
          {card}
        </Put>
      ))}
    </g>
  )
}

const HAND = [face(14, 'spade'), face(13, 'heart', { finish: 'gloss' }), face(12, 'diamond'), face(11, 'club', { finish: 'engraved' }), face(10, 'heart'), face(7, 'spade', { finish: 'golden' }), face(4, 'diamond', { silenced: true }), face(2, 'club')]
const HAND2 = [face(10, 'spade'), face(9, 'diamond'), face(8, 'club'), face(6, 'heart'), face(3, 'spade', { finish: 'gloss' }), face(11, 'heart'), face(13, 'club'), face(14, 'diamond')]

/** Everything at real size, drawn 1:1. */
function Strip({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${String(x)} ${String(y)})`}>
      <rect width={640} height={260} fill={PANEL} />
      <Hand x={14} y={28} cards={HAND} />
      <Hand x={188} y={28} cards={HAND2} />
      {[face(14, 'heart'), face(13, 'spade'), face(12, 'heart'), face(11, 'diamond'), face(10, 'club')].map((el, i) => (
        <Put key={`t${String(i)}`} x={366 + i * 54} y={14} w={50} h={70}>{el}</Put>
      ))}
      {CHARM_IDS.slice(0, 11).map((id, i) => <Put key={id} x={14 + i * 56} y={100} w={52} h={52}><CharmArt id={id} /></Put>)}
      {DEALER_IDS.map((id, i) => <Put key={id} x={14 + i * 52} y={158} w={48} h={48}><DealerArt id={id} /></Put>)}
      {ITEM_IDS.filter((_, i) => i % 3 === 0).map((id, i) => <Put key={id} x={14 + i * 60} y={206} w={56} h={56}><ItemArt id={id} /></Put>)}
      <Put x={540} y={162} w={20} h={20}><Chip /></Put>
      <Put x={566} y={158} w={28} h={28}><Chip /></Put>
      <Put x={540} y={196} w={20} h={20}><Sunburst /></Put>
      <Put x={566} y={192} w={28} h={28}><Sunburst /></Put>
      <Put x={598} y={160} w={36} h={36}><TableLamp /></Put>
      <Put x={600} y={206} w={24} h={24}><SuitGlyph suit="heart" /></Put>
    </g>
  )
}

function Main() {
  const els: ReactElement[] = []
  SUITS.forEach((suit, s) =>
    RANKS.forEach((rank, r) => {
      els.push(<Put key={`c${suit}${String(rank)}`} x={10 + r * 105} y={10 + s * 145} w={100} h={140}>{face(rank, suit)}</Put>)
    }),
  )
  const extras = [face(9, 'heart', { finish: 'gloss' }), face(13, 'spade', { finish: 'engraved' }), face(5, 'diamond', { finish: 'golden' }), face(12, 'club', { silenced: true }), face(14, 'heart', { finish: 'golden', silenced: true }), <CardBack key="back" />]
  extras.forEach((el, i) => els.push(<Put key={`x${String(i)}`} x={1390 + (i % 3) * 105} y={10 + Math.floor(i / 3) * 145} w={100} h={140}>{el}</Put>))
  SUITS.forEach((suit, i) => els.push(<Put key={suit} x={1390 + i * 54} y={310} w={45} h={45} bg="#f4ecda"><SuitGlyph suit={suit} /></Put>))
  els.push(<Strip key="strip" x={1050} y={1236} />)
  CHARM_IDS.forEach((id, i) => els.push(<Put key={`s${id}`} x={10 + (i % 10) * 104} y={600 + Math.floor(i / 10) * 104} w={96} h={96}><CharmArt id={id} /></Put>))
  ITEM_IDS.forEach((id, i) => els.push(<Put key={`i${id}`} x={10 + (i % 11) * 98} y={1030 + Math.floor(i / 11) * 98} w={96} h={96} bg={PANEL}><ItemArt id={id} /></Put>))
  DEALER_IDS.forEach((id, i) => els.push(<Put key={`d${id}`} x={10 + (i % 5) * 136} y={1236 + Math.floor(i / 5) * 136} w={128} h={128}><DealerArt id={id} /></Put>))
  els.push(<Put key="chip" x={700} y={1236} w={96} h={96} bg={PANEL}><Chip /></Put>)
  els.push(<Put key="sun" x={804} y={1236} w={96} h={96} bg={PANEL}><Sunburst /></Put>)
  els.push(<Put key="lamp" x={908} y={1236} w={96} h={96} bg={PANEL}><TableLamp /></Put>)
  els.push(<Put key="door" x={1100} y={600} w={540} h={360}><Entrance /></Put>)
  els.push(<Put key="door-s" x={1100} y={980} w={270} h={180}><Entrance /></Put>)
  els.push(<Put key="door-xs" x={1390} y={980} w={180} h={120}><Entrance /></Put>)
  return <Sheet w={1700} h={1700}>{els}</Sheet>
}

/** One family large: `size` px wide each (a whole multiple of its grid), `per` to a row. */
function Zoom({ items, size, per, ratio = 1 }: { items: readonly ReactElement[]; size: number; per: number; ratio?: number }) {
  const w = per * (size + 10) + 10
  const h = Math.ceil(items.length / per) * (size * ratio + 10) + 10
  const side = Math.max(w, h)
  return (
    <Sheet w={side} h={side}>
      {items.map((el, i) => (
        <Put key={String(i)} x={10 + (i % per) * (size + 10)} y={10 + Math.floor(i / per) * (size * ratio + 10)} w={size} h={size * ratio}>
          {el}
        </Put>
      ))}
    </Sheet>
  )
}

function write(name: string, sheet: ReactElement, px: number) {
  const file = join(OUT, name)
  writeFileSync(file, renderToStaticMarkup(sheet))
  const ql = spawnSync('qlmanage', ['-t', '-s', String(px), '-o', OUT, file], { encoding: 'utf8' })
  console.log(ql.status === 0 ? `wrote ${file}.png` : ql.stderr)
}

mkdirSync(OUT, { recursive: true })
const only = process.argv[2]
if (!only || only === 'main') write('art.svg', <Main />, 1700)
if (!only || only === 'strip') write('strip.svg', <Sheet w={660} h={660}><Strip x={10} y={10} /></Sheet>, 660)
if (!only || only === 'cards') {
  const courts = SUITS.flatMap((suit) => ([11, 12, 13] as const).map((rank) => face(rank, suit)))
  write('zoom-cards.svg', <Zoom items={[...courts, face(14, 'spade'), face(14, 'heart'), face(10, 'diamond'), face(9, 'club'), face(9, 'heart', { finish: 'gloss' }), face(13, 'spade', { finish: 'engraved' }), face(5, 'diamond', { finish: 'golden' }), face(12, 'club', { silenced: true }), <CardBack key="b" />]} size={200} per={7} ratio={1.4} />, 1600)
}
if (!only || only === 'charms') write('zoom-charms.svg', <Zoom items={CHARM_IDS.map((id) => <CharmArt key={id} id={id} />)} size={192} per={8} />, 1650)
if (!only || only === 'items') write('zoom-items.svg', <Zoom items={ITEM_IDS.map((id) => <ItemArt key={id} id={id} />)} size={192} per={7} />, 1440)
if (!only || only === 'dealers') write('zoom-dealers.svg', <Zoom items={DEALER_IDS.map((id) => <DealerArt key={id} id={id} />)} size={256} per={5} />, 1360)
if (!only || only === 'props') write('zoom-props.svg', <Zoom items={[<Chip key="c" />, <Sunburst key="s" />, <TableLamp key="l" />, <Entrance key="e" />]} size={360} per={4} />, 1490)
