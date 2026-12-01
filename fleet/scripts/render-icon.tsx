// The game's icon, drawn by the game's own art: a battleship crossing a radar's
// glass corner to corner, the glass ruled like the battle grid, the sweep turned to
// the ship, a red hit bursting on its forward deck in a yellow targeting frame. No words. Writes public/favicon.svg,
// art/icon.svg and art/icon.png (512 px, the store's tile; macOS's qlmanage draws it).
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { circle, num, wedge } from '../src/features/fleet/art/kit'
import { HitMark } from '../src/features/fleet/art/marks'
import { P } from '../src/features/fleet/art/palette'
import { UnitArt } from '../src/features/fleet/art/units'

const root = join(import.meta.dir, '..')
const S = 512
const C = S / 2
/** The battleship's tilt (degrees, negative is bow up), its size, and its hit: how
 *  far forward of the middle the burst lands, and how big it is. */
const TILT = -38
const SHIP_W = 600
const SHIP_H = 120
const HIT = { along: 96, size: 190 }

function Put({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactElement }) {
  return (
    <svg x={x} y={y} width={w} height={h}>
      {children}
    </svg>
  )
}

/** A targeting frame's four corners around (x, y), `r` out, each arm `arm` long. */
function brackets(x: number, y: number, r: number, arm: number): string {
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    .map(([sx = 0, sy = 0]) => `M${num(x + sx * r)} ${num(y + sy * (r - arm))}V${num(y + sy * r)}H${num(x + sx * (r - arm))}`)
    .join('')
}

function Icon() {
  const cell = S / 9
  const grid = Array.from({ length: 10 }, (_, i) => `M${num(i * cell)} 0V${String(S)}M0 ${num(i * cell)}H${String(S)}`).join('')
  const rings = [110, 220, 330].map((r) => circle(C, C, r)).join('')
  const rad = (TILT * Math.PI) / 180
  const hx = C + HIT.along * Math.cos(rad)
  const hy = C + HIT.along * Math.sin(rad)
  /** The sweep points at the hit (its bearing, clockwise from up). */
  const bearing = 90 + TILT
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={S} height={S} viewBox={`0 0 ${String(S)} ${String(S)}`}>
      <rect width={S} height={S} fill={P.glass} />
      <path d={grid} stroke={P.radarDeep} strokeWidth={2.5} opacity={0.6} />
      <path d={rings} fill="none" stroke={P.radarDeep} strokeWidth={8} />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={String(i)} d={wedge(C, C, 420, bearing - 80 + i * 8, bearing - 72 + i * 8 + 0.5)} fill={P.radar} opacity={0.03 + i * 0.03} />
      ))}
      <path d={`M${String(C)} ${String(C)}L${num(C + 420 * Math.sin((bearing * Math.PI) / 180))} ${num(C - 420 * Math.cos((bearing * Math.PI) / 180))}`} stroke={P.radarLit} strokeWidth={6} opacity={0.8} />
      {[0.35, 0.5].map((k, i) => (
        <path key={String(i)} d={`${circle(C, C, 360 + i * 30)}`} fill="none" stroke={P.ink} strokeWidth={60} opacity={k} />
      ))}
      <g transform={`rotate(${String(TILT)} ${String(C)} ${String(C)})`}>
        <Put x={C - SHIP_W / 2} y={C - SHIP_H / 2} w={SHIP_W} h={SHIP_H}>
          <UnitArt unit="battleship" />
        </Put>
      </g>
      <Put x={hx - HIT.size / 2} y={hy - HIT.size / 2} w={HIT.size} h={HIT.size}>
        <HitMark />
      </Put>
      <path d={brackets(hx, hy, 104, 34)} fill="none" stroke={P.ink} strokeWidth={26} strokeLinejoin="miter" />
      <path d={brackets(hx, hy, 104, 34)} fill="none" stroke={P.yellow} strokeWidth={13} strokeLinejoin="miter" />
    </svg>
  )
}

const svg = renderToStaticMarkup(<Icon />)
  .replaceAll(' class="art"', '')
  .replaceAll(' aria-hidden="true"', '')

mkdirSync(join(root, 'art'), { recursive: true })
writeFileSync(join(root, 'art/icon.svg'), svg)
writeFileSync(join(root, 'public/favicon.svg'), svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', join(root, 'art'), join(root, 'art/icon.svg')], { stdio: 'ignore' })
copyFileSync(join(root, 'art/icon.svg.png'), join(root, 'art/icon.png'))
rmSync(join(root, 'art/icon.svg.png'))
console.log('art/icon.png, art/icon.svg, public/favicon.svg')
