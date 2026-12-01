// The game's icon in pixels (64 × 64, drawn by the game's own sprites): three
// cards fanned (K♥ and Q♦ leaning out behind, A♠ before them) over a gold
// sunburst on black lacquer, in a notched gold frame. The fan is a pixel shear
// (rows stepped sideways), so every pixel stays square. Writes public/favicon.svg,
// art/icon.svg and art/icon.png (512 px, the store's tile; macOS's qlmanage draws it).
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { faceRows } from '../src/features/golden-hand/art/cards/face'
import { angle, dist, grid, offRay, plot, rowsOf, type Grid } from '../src/features/golden-hand/art/pixel'
import { PixelSprite } from '../src/features/golden-hand/art/PixelSprite'

const root = join(import.meta.dir, '..')
const S = 64
const RED = { s: 'r', S: 'R', z: 'x' } as const

/** A card's rows laid on the grid at (x, y), each row stepped `lean` pixels per 6 rows from its foot (negative leans left). */
function card(g: Grid, rows: readonly string[], x: number, y: number, lean: number): void {
  rows.forEach((row, r) => {
    const shift = Math.round((lean * (rows.length - 1 - r)) / 6)
    for (let c = 0; c < row.length; c++) {
      const ch = row.charAt(c)
      if (ch === '.') continue
      plot(g, x + c + shift, y + r, (RED as Readonly<Record<string, string>>)[ch] ?? ch)
    }
    // a shadow pixel down the right edge, to lift the card off the rays
    plot(g, x + row.length + shift, y + r + 1, 'K')
  })
}

function icon(): string[] {
  const g = grid(S, S, 'K')
  // the sunburst behind
  g.forEach((row, y) => {
    row.forEach((_, x) => {
      const d = dist(x, y, 32, 30)
      const a = angle(x, y, 32, 30)
      const across = (off: number) => (off * Math.PI * d) / 180
      if (d < 8) plot(g, x, y, 'G')
      else if (d < 34 && across(offRay(a, 16)) < 0.7 + d * 0.05) plot(g, x, y, d < 22 ? 'g' : 'd')
      else if (d < 26 && across(offRay(a, 16, 11.25)) < 0.5 + d * 0.025) plot(g, x, y, 'D')
    })
  })
  card(g, faceRows(13, 'heart', null), 8, 13, -1)
  card(g, faceRows(12, 'diamond', null), 31, 13, 1)
  card(g, faceRows(14, 'spade', null), 20, 20, 0)
  // the frame: lacquer margin, a deep gold edge and a gold line, corners notched
  const inFrame = (x: number, y: number, i: number) => x >= i && y >= i && x <= S - 1 - i && y <= S - 1 - i
  const notch = (x: number, y: number, i: number, n: number) => {
    const dx = Math.min(x - i, S - 1 - i - x)
    const dy = Math.min(y - i, S - 1 - i - y)
    return dx < n && dy < n
  }
  g.forEach((row, y) => {
    row.forEach((_, x) => {
      if (!inFrame(x, y, 2) || notch(x, y, 2, 4)) plot(g, x, y, 'K')
      const ring = (i: number, n: number) => inFrame(x, y, i) && !inFrame(x, y, i + 1) && !notch(x, y, i, n)
      const step = (i: number, n: number) => {
        const dx = Math.min(x - i, S - 1 - i - x)
        const dy = Math.min(y - i, S - 1 - i - y)
        return (dx === n && dy >= 0 && dy <= n) || (dy === n && dx >= 0 && dx <= n)
      }
      if (ring(2, 4) || step(2, 4)) plot(g, x, y, 'd')
      if (ring(4, 3) || step(4, 3)) plot(g, x, y, 'g')
    })
  })
  return rowsOf(g)
}

const svg = renderToStaticMarkup(<PixelSprite rows={icon()} />)
  .replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" `)
  .replace(' class="art"', '')
  .replace(' aria-hidden="true"', '')

mkdirSync(join(root, 'art'), { recursive: true })
writeFileSync(join(root, 'art/icon.svg'), svg)
writeFileSync(join(root, 'public/favicon.svg'), svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', join(root, 'art'), join(root, 'art/icon.svg')], { stdio: 'ignore' })
copyFileSync(join(root, 'art/icon.svg.png'), join(root, 'art/icon.png'))
rmSync(join(root, 'art/icon.svg.png'))
console.log('art/icon.png, art/icon.svg, public/favicon.svg')
