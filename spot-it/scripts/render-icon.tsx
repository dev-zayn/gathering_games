// The game's icon from its own art: the awning across the top and a brass tray
// with four of the market's things. Writes public/favicon.svg and art/icon.png
// (512 px, the store's tile; macOS's qlmanage draws it).
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { P } from '../src/art/ink'
import { Tray } from '../src/art/Tray'
import { Dallah } from '../src/art/symbols/Dallah'
import { Istikan } from '../src/art/symbols/Istikan'
import { Palm } from '../src/art/symbols/Palm'
import { Pomegranate } from '../src/art/symbols/Pomegranate'

const root = join(import.meta.dir, '..')
const place = (markup: string, x: number, y: number, size: number, turn = 0) =>
  `<g transform="rotate(${String(turn)} ${String(x + size / 2)} ${String(y + size / 2)})">${markup.replace(/^<svg /, `<svg x="${String(x)}" y="${String(y)}" width="${String(size)}" height="${String(size)}" `)}</g>`
const draw = (c: Parameters<typeof createElement>[0]) => renderToStaticMarkup(createElement(c))

const stripes = Array.from({ length: 8 }, (_, i) =>
  `<path d="M${String(i * 64)} 0H${String(i * 64 + 64)}V88A32 32 0 0 1 ${String(i * 64)} 88Z" fill="${i % 2 === 0 ? P.sumac : P.cream}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`,
).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<rect width="512" height="512" fill="${P.jute}"/>
${stripes}<rect x="0" y="0" width="512" height="96" fill="none"/>
${place(draw(Tray), 70, 132, 372)}
${place(draw(Istikan), 196, 176, 124, -6)}
${place(draw(Dallah), 118, 270, 118, 12)}
${place(draw(Pomegranate), 296, 268, 104, -10)}
${place(draw(Palm), 206, 338, 100, 6)}
</svg>`

writeFileSync(join(root, 'public', 'favicon.svg'), svg)
const out = join(root, 'scripts', 'out')
mkdirSync(out, { recursive: true })
const tmp = join(out, 'icon.svg')
writeFileSync(tmp, svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', out, tmp], { stdio: 'ignore' })
copyFileSync(join(out, 'icon.svg.png'), join(root, 'art', 'icon.png'))
console.log('public/favicon.svg, art/icon.png')
