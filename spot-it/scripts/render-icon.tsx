// The game's icon: the stall's awning across the top and a brass tray with four
// of the deck's emoji on it. Writes public/favicon.svg and art/icon.png (512 px,
// the store's tile; macOS's qlmanage draws it, with Apple's colour emoji).
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { P } from '../src/art/ink'
import { Tray } from '../src/art/Tray'

const root = join(import.meta.dir, '..')
const EMOJI_FONT = 'Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'

const stripes = Array.from({ length: 8 }, (_, i) =>
  `<path d="M${String(i * 64)} 0H${String(i * 64 + 64)}V88A32 32 0 0 1 ${String(i * 64)} 88Z" fill="${i % 2 === 0 ? P.sumac : P.cream}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`,
).join('')

/** One emoji on the tray: its centre, its size, its turn. */
const thing = (glyph: string, x: number, y: number, size: number, turn: number) =>
  `<text x="${String(x)}" y="${String(y)}" font-size="${String(size)}" text-anchor="middle" dominant-baseline="central" font-family="${EMOJI_FONT}" transform="rotate(${String(turn)} ${String(x)} ${String(y)})">${glyph}</text>`

const tray = renderToStaticMarkup(createElement(Tray)).replace(/^<svg /, '<svg x="70" y="132" width="372" height="372" ')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<rect width="512" height="512" fill="${P.jute}"/>
${stripes}
${tray}
${thing('☕', 258, 250, 118, -6)}
${thing('🍉', 168, 352, 92, 14)}
${thing('🐪', 350, 350, 92, -10)}
${thing('🌴', 258, 424, 80, 6)}
</svg>`

writeFileSync(join(root, 'public', 'favicon.svg'), svg)
const out = join(root, 'scripts', 'out')
mkdirSync(out, { recursive: true })
const tmp = join(out, 'icon.svg')
writeFileSync(tmp, svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', out, tmp], { stdio: 'ignore' })
copyFileSync(join(out, 'icon.svg.png'), join(root, 'art', 'icon.png'))
console.log('public/favicon.svg, art/icon.png')
