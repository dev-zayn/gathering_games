// The game's icon, drawn by the game's own art: the dark terrazzo under a string of
// bulbs, a double-six lying across it and a 6|3 standing against it, joined six to six.
// No words. Writes public/favicon.svg, art/icon.svg and art/icon.png (512 px, the
// store's tile; macOS's qlmanage draws it).
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Bulbs } from '../src/features/domino/art/Bulbs'
import { Tile } from '../src/features/domino/art/Tile'
import { TONES } from '../src/features/domino/art/palette'

const root = join(import.meta.dir, '..')
const S = 512
/** The terrazzo's chips: x, y, r, tone (-1 ivory). */
const CHIPS: readonly (readonly [number, number, number, number])[] = [
  [52, 420, 7, 0],
  [118, 470, 5, 1],
  [440, 450, 8, 2],
  [470, 330, 5, 3],
  [40, 300, 5, -1],
  [300, 480, 6, 3],
  [210, 440, 4, -1],
  [400, 160, 5, 0],
  [90, 180, 6, 2],
  [470, 230, 4, -1],
]

function Put({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactElement }) {
  return (
    <svg x={x} y={y} width={w} height={h} overflow="visible">
      {children}
    </svg>
  )
}

function Icon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={S} height={S} viewBox={`0 0 ${String(S)} ${String(S)}`}>
      <defs>
        <radialGradient id="glow" cx="50%" cy="0%" r="85%">
          <stop offset="0" stopColor="#ffd68c" stopOpacity="0.38" />
          <stop offset="1" stopColor="#ffd68c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={S} height={S} fill="#1b2123" />
      <rect width={S} height={S} fill="url(#glow)" />
      {CHIPS.map(([x, y, r, t]) => (
        <circle key={`${String(x)}-${String(y)}`} cx={x} cy={y} r={r} fill={t < 0 ? '#f6f0e2' : (TONES[t]?.base ?? '#fff')} opacity={t < 0 ? 0.35 : 0.6} />
      ))}
      <Put x={-10} y={18} w={S + 20} h={80}>
        <Bulbs />
      </Put>
      <g transform="rotate(-12 256 300)">
        <Put x={58} y={226} w={260} h={130}>
          <Tile a={6} b={6} />
        </Put>
        <Put x={318} y={161} w={130} h={260}>
          <Tile a={6} b={3} vertical />
        </Put>
      </g>
    </svg>
  )
}

const svg = renderToStaticMarkup(<Icon />)
  .replaceAll(' class="art block overflow-visible"', ' overflow="visible"')
  .replaceAll(' class="art overflow-visible"', ' overflow="visible"')
  .replaceAll(' class="bulb"', '')
  .replaceAll(' class="art"', '')
  .replaceAll(' aria-hidden="true"', '')
  .replace(/ style="animation-delay:[^"]*"/g, '')

mkdirSync(join(root, 'art'), { recursive: true })
writeFileSync(join(root, 'art/icon.svg'), svg)
writeFileSync(join(root, 'public/favicon.svg'), svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', join(root, 'art'), join(root, 'art/icon.svg')], { stdio: 'ignore' })
copyFileSync(join(root, 'art/icon.svg.png'), join(root, 'art/icon.png'))
rmSync(join(root, 'art/icon.svg.png'))
console.log('art/icon.png, art/icon.svg, public/favicon.svg')
