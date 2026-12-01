// The contact sheet of معركة الأساطيل's art: `bun scripts/render-art.tsx` writes
// scripts/out/art.svg (git-ignored) and a PNG of it by macOS's Quick Look
// (scripts/out/art.svg.png): three 9 × 9 grids at 30 px cells (this side's fleet on
// the sea under fire, the enemy's wrecks on the radar glass with every mark, the
// enemy's fleet revealed), two crafts down a column, every craft in every tone at
// 60 px cells, the marks at 26 px over a dark grid, the weapons at 28 px on keys, the
// officers at 56 px, the theatre's fx, the props. `bun scripts/render-art.tsx zoom`
// writes zoom.svg(.png): every drawing large.
import { mkdirSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import type { ReactElement, ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { SIZE, UNIT_IDS, UNIT_LENGTH, type Dir, type UnitId, type Weapon } from '../shared/fleet/types'
import { Explosion, Missile, RadarSweep, Smoke, Splash } from '../src/features/fleet/art/fx'
import { AimMark, HitMark, MissMark, ScanMark, SunkMark } from '../src/features/fleet/art/marks'
import { OfficerArt } from '../src/features/fleet/art/officers'
import { P } from '../src/features/fleet/art/palette'
import { Emblem, Medal, Radar, Warning } from '../src/features/fleet/art/props'
import { UnitArt, type UnitTone } from '../src/features/fleet/art/units'
import { WeaponIcon } from '../src/features/fleet/art/weapons'

const OUT = join(import.meta.dir, 'out')
const WEAPONS: readonly Weapon[] = ['shot', 'salvo', 'raid', 'blast', 'scan']
const TONES: readonly UnitTone[] = ['friend', 'foe', 'wreck']
const LEVELS = ['easy', 'medium', 'hard'] as const

/** A drawing placed at (x, y), w × h. */
function Put({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactElement }) {
  return (
    <svg x={x} y={y} width={w} height={h}>
      {children}
    </svg>
  )
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} fill={P.whiteDeep} fontFamily="Helvetica, Arial" fontSize={13}>
      {children}
    </text>
  )
}

/** A 9 × 9 grid at (x, y), `cell` px a side, on the sea or the radar's glass. */
function Grid({ x, y, cell, glass, children }: { x: number; y: number; cell: number; glass?: boolean; children?: ReactNode }) {
  const side = cell * SIZE
  const lines = Array.from({ length: SIZE + 1 }, (_, i) => `M${String(x + i * cell)} ${String(y)}v${String(side)}M${String(x)} ${String(y + i * cell)}h${String(side)}`).join('')
  return (
    <g>
      <rect x={x} y={y} width={side} height={side} fill={glass ? P.glass : P.sea} />
      <path d={lines} stroke={glass ? P.radarDeep : P.seaLit} strokeWidth={1} />
      {children}
    </g>
  )
}

/** A craft on a grid at (row, col), along a row or down a column (the box turned a quarter). */
function Craft({ x, y, cell, unit, row, col, dir, tone }: { x: number; y: number; cell: number; unit: UnitId; row: number; col: number; dir: Dir; tone: UnitTone }) {
  const w = UNIT_LENGTH[unit] * cell
  const left = x + col * cell
  const top = y + row * cell
  const art = <UnitArt unit={unit} tone={tone} />
  if (dir === 'h') return <Put x={left} y={top} w={w} h={cell}>{art}</Put>
  return (
    <g transform={`translate(${String(left + cell)} ${String(top)}) rotate(90)`}>
      <Put x={0} y={0} w={w} h={cell}>{art}</Put>
    </g>
  )
}

/** A mark `size` px square centred in the cell at (row, col). */
function Mark({ x, y, cell, row, col, size = 26, children }: { x: number; y: number; cell: number; row: number; col: number; size?: number; children: ReactElement }) {
  const off = (cell - size) / 2
  return <Put x={x + col * cell + off} y={y + row * cell + off} w={size} h={size}>{children}</Put>
}

const FLEET: readonly { unit: UnitId; row: number; col: number; dir: Dir }[] = [
  { unit: 'battleship', row: 0, col: 1, dir: 'h' },
  { unit: 'attackPlane', row: 2, col: 3, dir: 'h' },
  { unit: 'spyPlane', row: 3, col: 8, dir: 'v' },
  { unit: 'fighter', row: 6, col: 0, dir: 'h' },
  { unit: 'tank', row: 6, col: 5, dir: 'v' },
]

/** The three boards at 30 px cells. */
function Boards({ x, y }: { x: number; y: number }) {
  const c = 30
  const at = (bx: number) => ({ x: bx, y, cell: c })
  const b1 = at(x)
  const b2 = at(x + 290)
  const b3 = at(x + 580)
  return (
    <g>
      <Label x={x} y={y - 8}>this side, under fire (friend, sea)</Label>
      <Grid {...b1}>
        {FLEET.map((f) => <Craft key={f.unit} {...b1} {...f} tone="friend" />)}
        {([[0, 2], [0, 3], [2, 5]] as const).map(([row, col]) => <Mark key={`h${String(row)}${String(col)}`} {...b1} row={row} col={col}><HitMark /></Mark>)}
        {([[1, 1], [4, 4], [5, 2], [8, 8], [3, 6]] as const).map(([row, col]) => <Mark key={`m${String(row)}${String(col)}`} {...b1} row={row} col={col}><MissMark /></Mark>)}
      </Grid>
      <Label x={x + 290} y={y - 8}>the enemy, all sunk (wreck, glass)</Label>
      <Grid {...b2} glass>
        {FLEET.map((f) => <Craft key={f.unit} {...b2} {...f} tone="wreck" />)}
        {([[0, 1], [0, 4], [6, 1]] as const).map(([row, col]) => <Mark key={`s${String(row)}${String(col)}`} {...b2} row={row} col={col}><SunkMark /></Mark>)}
        {([[2, 4], [2, 6]] as const).map(([row, col]) => <Mark key={`h${String(row)}${String(col)}`} {...b2} row={row} col={col}><HitMark /></Mark>)}
        {([[1, 0], [4, 2], [5, 6], [8, 1]] as const).map(([row, col]) => <Mark key={`m${String(row)}${String(col)}`} {...b2} row={row} col={col}><MissMark /></Mark>)}
        {([[4, 0], [4, 1], [5, 0], [5, 1]] as const).map(([row, col]) => <Mark key={`c${String(row)}${String(col)}`} {...b2} row={row} col={col}><ScanMark /></Mark>)}
        <Mark {...b2} row={8} col={4}><AimMark /></Mark>
      </Grid>
      <Label x={x + 580} y={y - 8}>the enemy revealed (foe, glass)</Label>
      <Grid {...b3} glass>
        {FLEET.map((f) => <Craft key={f.unit} {...b3} {...f} tone="foe" />)}
        {([[0, 1], [6, 6], [4, 8]] as const).map(([row, col]) => <Mark key={`h${String(row)}${String(col)}`} {...b3} row={row} col={col}><HitMark /></Mark>)}
      </Grid>
    </g>
  )
}

/** Every craft in every tone at 50 px cells, a column per tone. */
function Units({ x, y }: { x: number; y: number }) {
  const c = 50
  return (
    <g>
      {TONES.map((tone, t) => (
        <g key={tone}>
          <Label x={x + t * 270} y={y - 8}>{`${tone}, 50 px cells`}</Label>
          {UNIT_IDS.map((unit, i) => {
            const len = UNIT_LENGTH[unit]
            const top = y + i * 60
            const grid = Array.from({ length: len + 1 }, (_, k) => `M${String(x + t * 270 + k * c)} ${String(top)}v${String(c)}`).join('')
            return (
              <g key={unit}>
                <rect x={x + t * 270} y={top} width={len * c} height={c} fill={t === 0 ? P.sea : P.glass} />
                <path d={grid} stroke={t === 0 ? P.seaLit : P.radarDeep} />
                <Put x={x + t * 270} y={top} w={len * c} h={c}><UnitArt unit={unit} tone={tone} /></Put>
              </g>
            )
          })}
        </g>
      ))}
    </g>
  )
}

const MARKS = [<HitMark key="hit" />, <MissMark key="miss" />, <ScanMark key="scan" />, <SunkMark key="sunk" />, <AimMark key="aim" />]
const FX = [<Explosion key="x" />, <Splash key="s" />, <Smoke key="m" />, <RadarSweep key="r" />, <Missile key="i" />]

/** The marks at 26 px in 30 px cells, on the glass and on the sea, then large. */
function Marks({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Label x={x} y={y - 8}>marks, 26 px</Label>
      {[true, false].map((glass, r) => (
        <g key={String(glass)}>
          <rect x={x} y={y + r * 30} width={150} height={30} fill={glass ? P.glass : P.sea} />
          <path d={Array.from({ length: 6 }, (_, k) => `M${String(x + k * 30)} ${String(y + r * 30)}v30`).join('')} stroke={glass ? P.radarDeep : P.seaLit} />
          {MARKS.map((m, i) => <Put key={String(i)} x={x + i * 30 + 2} y={y + r * 30 + 2} w={26} h={26}>{m}</Put>)}
        </g>
      ))}
      {MARKS.map((m, i) => <Put key={`l${String(i)}`} x={x + 170 + i * 66} y={y - 2} w={60} h={60}>{m}</Put>)}
    </g>
  )
}

/** The weapons at 28 px on dark keys, then large. */
function Weapons({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Label x={x} y={y - 8}>weapons, 28 px on keys</Label>
      {WEAPONS.map((w, i) => (
        <g key={w}>
          <rect x={x + i * 50} y={y} width={44} height={44} rx={8} fill={P.panel} stroke={P.ink} strokeWidth={2} />
          <Put x={x + i * 50 + 8} y={y + 8} w={28} h={28}><WeaponIcon weapon={w} /></Put>
          <rect x={x + i * 50} y={y + 54} width={44} height={44} rx={8} fill={P.panelLit} stroke={P.yellow} strokeWidth={2} />
          <Put x={x + i * 50 + 8} y={y + 62} w={28} h={28}><WeaponIcon weapon={w} /></Put>
          <Put x={x + i * 76} y={y + 108} w={72} h={72}><WeaponIcon weapon={w} /></Put>
        </g>
      ))}
    </g>
  )
}

function Officers({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Label x={x} y={y - 8}>officers, 56 px and 96 px</Label>
      {LEVELS.map((level, i) => (
        <g key={level}>
          <Put x={x + i * 64} y={y} w={56} h={56}><OfficerArt level={level} /></Put>
          <Put x={x + 196 + i * 100} y={y} w={96} h={96}><OfficerArt level={level} /></Put>
        </g>
      ))}
    </g>
  )
}

function Main() {
  return (
    <Sheet side={1400}>
      <Boards x={20} y={34} />
      <Marks x={890} y={34} />
      <Weapons x={890} y={130} />
      <Officers x={890} y={350} />
      <Units x={20} y={340} />
      <Label x={890} y={476}>fx, 96 px and 40 px</Label>
      {FX.map((el, i) => <Put key={String(i)} x={890 + i * 100} y={484} w={96} h={96}>{el}</Put>)}
      {FX.map((el, i) => <Put key={`s${String(i)}`} x={890 + i * 46} y={588} w={40} h={40}>{el}</Put>)}
      <Label x={20} y={672}>props</Label>
      <Put x={20} y={680} w={360} h={240}><Radar /></Put>
      <Put x={400} y={680} w={180} h={120}><Radar /></Put>
      <Put x={400} y={810} w={110} h={110}><Emblem /></Put>
      <Put x={520} y={810} w={110} h={110}><Medal /></Put>
      <Put x={600} y={680} w={120} h={120}><Emblem /></Put>
      <Put x={730} y={680} w={120} h={120}><Medal /></Put>
      <Put x={640} y={860} w={48} h={48}><Emblem /></Put>
      <Put x={700} y={860} w={48} h={48}><Medal /></Put>
      <Put x={890} y={680} w={400} h={40}><Warning /></Put>
      <Put x={890} y={730} w={200} h={20}><Warning /></Put>
      <Put x={1100} y={733} w={190} h={14}><Warning count={14} /></Put>
      <Put x={20} y={960} w={1360} h={390}><Zoomed /></Put>
    </Sheet>
  )
}

/** A strip of units at 100 px cells, for a close look (fits under the main sheet). */
function Zoomed() {
  return (
    <svg viewBox="0 0 1360 390">
      <rect width={1360} height={390} fill={P.panelDeep} />
      <Put x={10} y={10} w={500} h={100}><UnitArt unit="battleship" /></Put>
      <Put x={10} y={120} w={400} h={100}><UnitArt unit="attackPlane" tone="foe" /></Put>
      <Put x={10} y={230} w={500} h={100}><UnitArt unit="battleship" tone="wreck" /></Put>
      <Put x={530} y={10} w={300} h={100}><UnitArt unit="spyPlane" /></Put>
      <Put x={530} y={120} w={300} h={100}><UnitArt unit="fighter" tone="foe" /></Put>
      <Put x={530} y={230} w={200} h={100}><UnitArt unit="tank" /></Put>
      <Put x={850} y={10} w={300} h={100}><UnitArt unit="fighter" tone="wreck" /></Put>
      <Put x={850} y={120} w={400} h={100}><UnitArt unit="attackPlane" tone="wreck" /></Put>
      <Put x={850} y={230} w={200} h={100}><UnitArt unit="tank" tone="wreck" /></Put>
      <Put x={1060} y={230} w={200} h={100}><UnitArt unit="tank" tone="foe" /></Put>
    </svg>
  )
}

function Sheet({ side, children }: { side: number; children: ReactNode }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={side} height={side} viewBox={`0 0 ${String(side)} ${String(side)}`}>
      <rect width={side} height={side} fill={P.night} />
      {children}
    </svg>
  )
}

/** Every drawing large, for a close look. */
function Zoom() {
  const items = [...MARKS, ...FX, ...WEAPONS.map((w) => <WeaponIcon key={w} weapon={w} />), ...LEVELS.map((l) => <OfficerArt key={l} level={l} />), <Emblem key="e" />, <Medal key="m" />]
  return (
    <Sheet side={1300}>
      {items.map((el, i) => <Put key={String(i)} x={10 + (i % 6) * 215} y={10 + Math.floor(i / 6) * 215} w={205} h={205}>{el}</Put>)}
      <Put x={10} y={870} w={630} h={420}><Radar /></Put>
      <Put x={660} y={870} w={630} h={63}><Warning /></Put>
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
if (!only || only === 'main') write('art.svg', <Main />, 1400)
if (!only || only === 'zoom') write('zoom.svg', <Zoom />, 1300)
