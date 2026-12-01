// A contact sheet of جنجفة بابل's art: `bun scripts/render-art.tsx` writes
// scripts/out/art.svg (git-ignored), then makes a PNG of it with macOS's Quick Look so it
// can be looked at: scripts/out/art.svg.png. Every card face, the finishes, the curse and
// the back (and a hand at its real size, overlapped as the table fans it), every seal,
// item and keeper at a large and a small size, the props; on the screens' brick grounds.
import { mkdirSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { CardBack, CardFace } from '../src/features/babylon/art/cards'
import { ItemArt } from '../src/features/babylon/art/items'
import { KeeperArt } from '../src/features/babylon/art/keepers'
import { P } from '../src/features/babylon/art/palette'
import { Coin, GateArch, LionFrieze, Rosette, Ziggurat } from '../src/features/babylon/art/props'
import { SealArt } from '../src/features/babylon/art/seals'
import { HAND_TYPES, RANKS, SUITS, type ItemId, type KeeperId, type OmenId, type SealId } from '../shared/run/types'

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'out')
const W = 1600

const SEALS: readonly SealId[] = [
  'scribe', 'farmer', 'ishtar', 'shamash', 'sin', 'marduk', 'enkidu', 'rivers', 'pebbles', 'priestess', 'merchant',
  'caravan', 'bricks', 'dawn', 'silent', 'trio', 'ziggurat', 'gardens', 'palm', 'sixty', 'eclipse', 'knuckles',
  'treasury', 'bag', 'porter', 'echo', 'lamassu', 'hammurabi', 'gilgamesh', 'nebuchadnezzar', 'tiamat', 'epic',
]
const OMENS: readonly OmenId[] = [
  'omen:sun', 'omen:moon', 'omen:star', 'omen:spade', 'omen:rise', 'omen:clay', 'omen:twin', 'omen:lapis',
  'omen:cuneiform', 'omen:gold', 'omen:treasure',
]
const ITEMS: readonly ItemId[] = [...HAND_TYPES.map((h) => `tablet:${h}` as const), ...OMENS]
const KEEPERS: readonly KeeperId[] = ['lion', 'dragon', 'bull', 'scorpion', 'humbaba', 'anzu', 'ereshkigal', 'pazuzu', 'nergal', 'lamashtu']

/** One picture placed at x, y, w × h. */
function At({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactNode }) {
  return (
    <svg x={x} y={y} width={w} height={h}>
      {children}
    </svg>
  )
}

/** A run of pictures left to right, `step` apart, on a ground of their own. */
function Row({ x, y, w, h, step, ground, items }: { x: number; y: number; w: number; h: number; step: number; ground: string; items: ReactNode[] }) {
  return (
    <g>
      <rect x={x - 6} y={y - 6} width={step * items.length - (step - w) + 12} height={h + 12} rx={6} fill={ground} />
      {items.map((item, i) => (
        <At key={i} x={x + i * step} y={y} w={w} h={h}>
          {item}
        </At>
      ))}
    </g>
  )
}

/** A hand of eight at its real size (44 × 62), fanned right to left, each card's left 55 % under its neighbour. */
function Hand({ x, y }: { x: number; y: number }) {
  const hand = [
    <CardFace rank={14} suit="sun" />,
    <CardFace rank={13} suit="moon" />,
    <CardFace rank={12} suit="star" finish="glazed" />,
    <CardFace rank={11} suit="spade" />,
    <CardFace rank={10} suit="sun" finish="golden" />,
    <CardFace rank={7} suit="moon" silenced />,
    <CardFace rank={5} suit="star" finish="inscribed" />,
    <CardFace rank={2} suit="spade" />,
  ]
  const step = 44 * 0.45
  return (
    <g>
      <rect x={x - 6} y={y - 6} width={step * 7 + 44 + 12} height={74} rx={6} fill={P.brickPanel} />
      {hand.map((card, i) => (
        <At key={i} x={x + step * (7 - i)} y={y} w={44} h={62}>
          {card}
        </At>
      ))}
    </g>
  )
}

const card = (w: number) => ({ w, h: w * 1.4 })

function Sheet() {
  const face = card(64)
  const big = card(124)
  const special = [
    <CardFace rank={12} suit="moon" finish="glazed" />,
    <CardFace rank={9} suit="spade" finish="inscribed" />,
    <CardFace rank={13} suit="star" finish="golden" />,
    <CardFace rank={11} suit="sun" silenced />,
    <CardBack />,
  ]
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={W} height={W} viewBox={`0 0 ${String(W)} ${String(W)}`}>
      <rect width={W} height={W} fill={P.brickDeep} />
      {SUITS.map((suit, s) => (
        <Row
          key={suit}
          x={20}
          y={20 + s * (face.h + 10)}
          w={face.w}
          h={face.h}
          step={face.w + 4}
          ground={P.brick}
          items={RANKS.map((rank) => <CardFace rank={rank} suit={suit} />)}
        />
      ))}
      <Row x={926} y={20} w={big.w} h={big.h} step={big.w + 6} ground={P.brick} items={special} />
      <Row x={926} y={212} w={44} h={62} step={48} ground={P.brickPanel} items={special} />
      <Hand x={1186} y={212} />
      <Row x={926} y={294} w={62} h={86.8} step={66} ground={P.brick} items={[<CardBack />, ...SUITS.map((s) => <CardFace rank={14} suit={s} />)]} />
      {[0, 1].map((r) => (
        <Row key={r} x={20} y={420 + r * 100} w={92} h={92} step={97} ground={P.brick} items={SEALS.slice(r * 16, r * 16 + 16).map((id) => <SealArt id={id} />)} />
      ))}
      <Row x={20} y={630} w={46} h={46} step={48.5} ground={P.brickPanel} items={SEALS.map((id) => <SealArt id={id} />)} />
      <Row x={20} y={700} w={70} h={70} step={74} ground={P.brickPanel} items={ITEMS.map((id) => <ItemArt id={id} />)} />
      <Row x={20} y={790} w={44} h={44} step={48} ground={P.brick} items={ITEMS.map((id) => <ItemArt id={id} />)} />
      <Row x={1040} y={790} w={44} h={44} step={52} ground={P.brickPanel} items={[<Coin />, <Rosette />, <Ziggurat />, <Coin />]} />
      <Row x={20} y={860} w={146} h={146} step={156} ground={P.brick} items={KEEPERS.map((id) => <KeeperArt id={id} />)} />
      <Row x={20} y={1030} w={56} h={56} step={60} ground={P.brick} items={KEEPERS.map((id) => <KeeperArt id={id} />)} />
      <Row x={640} y={1030} w={56} h={56} step={60} ground={P.brickPanel} items={KEEPERS.map((id) => <KeeperArt id={id} bare />)} />
      <Row x={1260} y={1030} w={30} h={30} step={32} ground={P.brickPanel} items={KEEPERS.map((id) => <KeeperArt id={id} />)} />
      <Row x={20} y={1110} w={150} h={150} step={160} ground={P.brickPanel} items={KEEPERS.slice(0, 4).map((id) => <KeeperArt id={id} bare />)} />
      <Row x={20} y={1282} w={444} h={296} step={450} ground={P.brick} items={[<GateArch />]} />
      <Row x={680} y={1110} w={140} h={140} step={150} ground={P.brick} items={[<Coin />, <Rosette />, <Ziggurat />]} />
      <rect x={1134} y={1104} width={452} height={96} rx={6} fill={P.lapis} />
      {[0, 1, 2, 3].map((i) => (
        <At key={i} x={1140 + i * 110} y={1112} w={104} h={80}>
          <LionFrieze />
        </At>
      ))}
      <Row x={500} y={1282} w={180} h={120} step={186} ground={P.brickPanel} items={[<GateArch />]} />
      <Row x={500} y={1430} w={120} h={80} step={126} ground={P.brick} items={[<GateArch />]} />
    </svg>
  )
}

mkdirSync(OUT, { recursive: true })
const file = join(OUT, 'art.svg')
writeFileSync(file, renderToStaticMarkup(<Sheet />))
const ql = spawnSync('qlmanage', ['-t', '-s', String(W), '-o', OUT, file], { encoding: 'utf8' })
console.log(ql.status === 0 ? `wrote ${file}.png` : ql.stderr)
