// A contact sheet of the chess art: `bun scripts/render-pieces.tsx` writes
// scripts/out/pieces.svg (git-ignored), then makes a PNG of it with macOS's
// Quick Look so it can be looked at: scripts/out/pieces.svg.png.
import { mkdirSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { PieceArt } from '../src/features/chess/art/pieces'
import type { PieceType, Side } from '../shared/chess/types'
import { ChessClock, Crown, Hourglass, Lantern, Scroll } from '../src/features/chess/art/props'

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'out')
const W = 1600
const LIGHT = '#ecd5a8'
const DARK = '#9c6a3d'
const TYPES: readonly PieceType[] = ['k', 'q', 'r', 'b', 'n', 'p']
const SIDES: readonly Side[] = ['w', 'b']

function Cell({ x, y, size, dark, children }: { x: number; y: number; size: number; dark: boolean; children: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} fill={dark ? DARK : LIGHT} />
      <svg x={x} y={y} width={size} height={size}>
        {children}
      </svg>
    </g>
  )
}

/** Every piece of both sets, each on a light and a dark square, at `size` px. */
function Strip({ y, size, gap }: { y: number; size: number; gap: number }) {
  const cells: ReactNode[] = []
  let x = 20
  for (const side of SIDES) {
    for (const type of TYPES) {
      for (const dark of [false, true]) {
        cells.push(
          <Cell key={`${side}${type}${String(dark)}`} x={x} y={y} size={size} dark={dark}>
            <PieceArt type={type} color={side} />
          </Cell>,
        )
        x += size
      }
      x += gap
    }
  }
  return <g>{cells}</g>
}

const BACK_RANK: readonly PieceType[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r']

/** The starting position, white at the bottom, squares of `size` px. */
function Board({ x, y, size }: { x: number; y: number; size: number }) {
  const cells: ReactNode[] = []
  for (let rank = 0; rank < 8; rank++) {
    for (let file = 0; file < 8; file++) {
      const dark = (rank + file) % 2 === 1
      const back = BACK_RANK[file] ?? 'p'
      const piece: { type: PieceType; side: Side } | null =
        rank === 0 ? { type: back, side: 'b' } : rank === 1 ? { type: 'p', side: 'b' } : rank === 6 ? { type: 'p', side: 'w' } : rank === 7 ? { type: back, side: 'w' } : null
      cells.push(
        <Cell key={`${String(rank)}-${String(file)}`} x={x + file * size} y={y + rank * size} size={size} dark={dark}>
          {piece && <PieceArt type={piece.type} color={piece.side} />}
        </Cell>,
      )
    }
  }
  return (
    <g>
      <rect x={x - 10} y={y - 10} width={size * 8 + 20} height={size * 8 + 20} rx={6} fill="#5a3a20" />
      {cells}
    </g>
  )
}

const PROPS = [Lantern, ChessClock, Crown, Scroll, Hourglass]
const H = 1600

/** One set's six pieces large, on alternating squares. */
function Row({ y, side, size }: { y: number; side: Side; size: number }) {
  return (
    <g>
      {TYPES.map((type, i) => (
        <Cell key={type} x={20 + i * size} y={y} size={size} dark={(i + (side === 'w' ? 0 : 1)) % 2 === 1}>
          <PieceArt type={type} color={side} />
        </Cell>
      ))}
    </g>
  )
}

function Sheet() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={W} height={H} viewBox={`0 0 ${String(W)} ${String(H)}`}>
      <rect width={W} height={H} fill="#1d140d" />
      <Row y={20} side="w" size={180} />
      <Row y={205} side="b" size={180} />
      <Board x={1150} y={40} size={44} />
      <Strip y={400} size={48} gap={0} />
      <Strip y={455} size={32} gap={0} />
      {SIDES.map((side, s) => (
        <g key={side}>
          {TYPES.map((type, i) =>
            [false, true].map((dark, d) => (
              <Cell key={`${type}${String(dark)}`} x={20 + (i * 2 + d) * 96} y={500 + s * 100} size={96} dark={dark}>
                <PieceArt type={type} color={side} />
              </Cell>
            )),
          )}
        </g>
      ))}
      <Board x={30} y={720} size={56} />
      {PROPS.map((Prop, i) => (
        <g key={Prop.name}>
          <rect x={510 + i * 210} y={710} width={200} height={200} rx={8} fill="#2b1e14" />
          <svg x={515 + i * 210} y={715} width={190} height={190}>
            <Prop />
          </svg>
        </g>
      ))}
      <Board x={520} y={940} size={44} />
      <Board x={920} y={940} size={32} />
    </svg>
  )
}

/** The twelve pieces at 260 px, to judge their curves. */
function Zoom() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={W} height={W} viewBox={`0 0 ${String(W)} ${String(W)}`}>
      <rect width={W} height={W} fill="#1d140d" />
      <Row y={20} side="w" size={260} />
      <Row y={290} side="b" size={260} />
      {PROPS.map((Prop, i) => (
        <g key={Prop.name}>
          <rect x={20 + i * 312} y={580} width={300} height={300} rx={8} fill="#2b1e14" />
          <svg x={20 + i * 312} y={580} width={300} height={300}>
            <Prop />
          </svg>
        </g>
      ))}
      {CLOSE.map(([type, side], i) => (
        <Cell key={`${type}${side}`} x={20 + i * 390} y={900} size={380} dark={i % 2 === 1}>
          <PieceArt type={type} color={side} />
        </Cell>
      ))}
    </svg>
  )
}

const CLOSE: readonly (readonly [PieceType, Side])[] = [
  ['n', 'w'],
  ['n', 'b'],
  ['k', 'w'],
  ['q', 'b'],
]

function write(name: string, sheet: ReactNode) {
  const file = join(OUT, name)
  writeFileSync(file, renderToStaticMarkup(sheet))
  const ql = spawnSync('qlmanage', ['-t', '-s', String(W), '-o', OUT, file], { encoding: 'utf8' })
  console.log(ql.status === 0 ? `wrote ${file}.png` : ql.stderr)
}

mkdirSync(OUT, { recursive: true })
write('pieces.svg', <Sheet />)
write('zoom.svg', <Zoom />)
