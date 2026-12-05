// The game's icon, drawn by the game's own art: the board's four colours in its corners,
// its ivory cross, a white die showing a six tumbling in the middle and a red pawn
// standing by it. No words. Writes public/favicon.svg, art/icon.svg and art/icon.png
// (512 px, the store's tile; macOS's qlmanage draws it).
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Die } from '../src/features/ludo/art/Die'
import { Pawn } from '../src/features/ludo/art/Pawn'
import { CARD, INK, TONES } from '../src/features/ludo/art/palette'

const root = join(import.meta.dir, '..')
const S = 512
const C = S / 2
/** The cross's arm width, the die's size and tilt, the pawn's box. */
const ARM = 168
const DIE = 250
const TILT = -14
const PAWN = { x: 36, y: 250, size: 230 }

function Put({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactElement }) {
  return (
    <svg x={x} y={y} width={w} height={h} overflow="visible">
      {children}
    </svg>
  )
}

function Icon() {
  const lines = Array.from({ length: 7 }, (_, i) => {
    const at = (i + 1) * (C / 3.5) - 18
    return `M${String(at)} ${String(C - ARM / 2)}V${String(C + ARM / 2)}M${String(C - ARM / 2)} ${String(at)}H${String(C + ARM / 2)}`
  }).join('')
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={S} height={S} viewBox={`0 0 ${String(S)} ${String(S)}`}>
      <rect width={C} height={C} fill={TONES[0].base} />
      <rect x={C} width={C} height={C} fill={TONES[1].base} />
      <rect x={C} y={C} width={C} height={C} fill={TONES[2].base} />
      <rect y={C} width={C} height={C} fill={TONES[3].base} />
      <rect y={C - ARM / 2} width={S} height={ARM} fill={CARD} />
      <rect x={C - ARM / 2} width={ARM} height={S} fill={CARD} />
      <path d={lines} stroke={INK} strokeWidth={3} opacity={0.18} />
      <rect y={C - ARM / 2} width={S} height={ARM} fill="none" stroke={INK} strokeWidth={6} />
      <rect x={C - ARM / 2} width={ARM} height={S} fill="none" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${String(TILT)} ${String(C + 20)} ${String(C - 20)})`}>
        <Put x={C + 20 - DIE / 2} y={C - 20 - DIE / 2} w={DIE} h={DIE}>
          <Die value={6} />
        </Put>
      </g>
      <Put x={PAWN.x} y={PAWN.y} w={PAWN.size} h={PAWN.size}>
        <Pawn colour={0} />
      </Put>
    </svg>
  )
}

const svg = renderToStaticMarkup(<Icon />)
  .replaceAll(' class="art overflow-visible"', ' overflow="visible"')
  .replaceAll(' class="art"', '')
  .replaceAll(' aria-hidden="true"', '')

mkdirSync(join(root, 'art'), { recursive: true })
writeFileSync(join(root, 'art/icon.svg'), svg)
writeFileSync(join(root, 'public/favicon.svg'), svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', join(root, 'art'), join(root, 'art/icon.svg')], { stdio: 'ignore' })
copyFileSync(join(root, 'art/icon.svg.png'), join(root, 'art/icon.png'))
rmSync(join(root, 'art/icon.svg.png'))
console.log('art/icon.png, art/icon.svg, public/favicon.svg')
