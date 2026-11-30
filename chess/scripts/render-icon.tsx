// The game's icon: an ivory king standing over a black knight on a walnut board
// laid out in depth, under the lantern's light on the hall's night tiles, drawn
// by the game's own art (src/features/chess/art). Writes public/favicon.svg,
// art/icon.svg and art/icon.png (512 px, the store's tile; macOS's qlmanage draws it).
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { PieceArt } from '../src/features/chess/art/pieces/PieceArt'

const root = join(import.meta.dir, '..')

/** A piece's <svg>, placed and sized in the icon. */
const piece = (type: 'k' | 'n', color: 'w' | 'b', x: number, y: number, size: number) =>
  renderToStaticMarkup(<PieceArt type={type} color={color} />).replace('<svg ', `<svg x="${String(x)}" y="${String(y)}" width="${String(size)}" height="${String(size)}" `)

/** The board in depth: rows widening toward the eye, maple and walnut. */
function board(): string {
  const rows = [
    [330, 362],
    [362, 400],
    [400, 446],
    [446, 502],
    [502, 570],
  ] as const
  const widthAt = (y: number) => 360 + ((y - 330) / 240) * 620
  const out: string[] = []
  rows.forEach(([y0, y1], r) => {
    for (let c = 0; c < 8; c++) {
      const x = (y: number, i: number) => 256 - widthAt(y) / 2 + (widthAt(y) / 8) * i
      const fill = (r + c) % 2 === 0 ? '#ecd5a8' : '#9c6a3d'
      out.push(`<path d="M${String(x(y0, c))} ${String(y0)}L${String(x(y0, c + 1))} ${String(y0)}L${String(x(y1, c + 1))} ${String(y1)}L${String(x(y1, c))} ${String(y1)}Z" fill="${fill}"/>`)
    }
  })
  return out.join('')
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<defs>
<radialGradient id="glow" cx="50%" cy="38%" r="60%"><stop offset="0" stop-color="#f2c56f" stop-opacity="0.42"/><stop offset="0.55" stop-color="#1a3a3a" stop-opacity="0.2"/><stop offset="1" stop-color="#0b1c1e" stop-opacity="0"/></radialGradient>
<pattern id="tiles" width="64" height="64" patternUnits="userSpaceOnUse"><g fill="none" stroke="#f2cd7a" stroke-opacity="0.09" stroke-width="1.6"><path d="M32 13 51 32 32 51 13 32Z"/><path d="M18.5 18.5h27v27h-27Z"/></g></pattern>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1c1e" stop-opacity="0.55"/><stop offset="0.35" stop-color="#0b1c1e" stop-opacity="0"/></linearGradient>
</defs>
<rect width="512" height="512" fill="#0b1c1e"/>
<rect width="512" height="512" fill="url(#tiles)"/>
<rect width="512" height="512" fill="url(#glow)"/>
<path d="M76 326H436L444 338H68Z" fill="#2a190e"/>
${board()}
<rect x="0" y="330" width="512" height="182" fill="url(#fade)"/>
<ellipse cx="300" cy="402" rx="120" ry="20" fill="#000" opacity="0.35"/>
<ellipse cx="148" cy="410" rx="84" ry="15" fill="#000" opacity="0.35"/>
${piece('n', 'b', 50, 214, 200)}
${piece('k', 'w', 158, 34, 380)}
</svg>`

mkdirSync(join(root, 'art'), { recursive: true })
writeFileSync(join(root, 'art/icon.svg'), svg)
writeFileSync(join(root, 'public/favicon.svg'), svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', join(root, 'art'), join(root, 'art/icon.svg')], { stdio: 'ignore' })
copyFileSync(join(root, 'art/icon.svg.png'), join(root, 'art/icon.png'))
execFileSync('rm', [join(root, 'art/icon.svg.png')])
console.log('art/icon.png, art/icon.svg, public/favicon.svg')
